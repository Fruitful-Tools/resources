import {
  RESERVED_RESOURCE_IDS,
  isReservedResourceId,
  isValidResourceFolder,
  routePagesSchema,
  type LocalizedText,
  type ResourceManifest,
  type RoutePage,
} from './manifest';
import { LOCALES, SITE_ORIGIN, type Locale } from './site';
import { localizePath, localizedPaths, stripSlashes } from './urls';

export interface ResourceInput {
  folder: string;
  manifest: ResourceManifest;
  /** Raw `pages` export from an optional routes.ts, or undefined when the file is absent. */
  routes?: unknown;
  hasPage: boolean;
  coverExists?: boolean;
}

export interface CatalogResource {
  id: string;
  folder: string;
  manifest: ResourceManifest;
  routes: RoutePage[];
}

export interface Catalog {
  resources: CatalogResource[];
}

export class ResourceValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ResourceValidationError';
  }
}

function issueSummary(issues: Array<{ path: PropertyKey[]; message: string }>): string {
  return issues
    .map((issue) => {
      const path = issue.path.length ? `${issue.path.map(String).join('.')}: ` : '';
      return `${path}${issue.message}`;
    })
    .join('; ');
}

function validateRoutes(folder: string, manifest: ResourceManifest, raw: unknown): RoutePage[] {
  if (raw === undefined) return [];
  const parsed = routePagesSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ResourceValidationError(
      `Resource "${folder}" has an invalid routes.ts pages export: ${issueSummary(parsed.error.issues)}.`,
    );
  }
  for (const page of parsed.data) {
    for (const locale of LOCALES) {
      if (manifest.status === 'published' && !page.locales[locale]) {
        throw new ResourceValidationError(
          `Resource "${folder}" route "${page.path}" needs a "${locale}" title and description to publish.`,
        );
      }
      if (page.locales[locale] && !manifest.locales[locale]) {
        throw new ResourceValidationError(
          `Resource "${folder}" route "${page.path}" declares locale "${locale}" that resource.yaml does not provide.`,
        );
      }
    }
  }
  return parsed.data;
}

function validateResource(input: ResourceInput): CatalogResource {
  const { folder, manifest } = input;
  if (!isValidResourceFolder(folder)) {
    throw new ResourceValidationError(
      `Resource folder "${folder}" is invalid: use lowercase kebab-case (a-z, 0-9, single hyphens).`,
    );
  }
  if (isReservedResourceId(folder)) {
    throw new ResourceValidationError(
      `Resource "${folder}" uses a reserved path segment (${RESERVED_RESOURCE_IDS.join(', ')}).`,
    );
  }
  if (manifest.id !== folder) {
    throw new ResourceValidationError(
      `Resource folder "${folder}" does not match resource.yaml id "${manifest.id}".`,
    );
  }
  if (manifest.type === 'external' && (input.hasPage || input.routes !== undefined)) {
    throw new ResourceValidationError(`External resource "${folder}" cannot define local pages.`);
  }
  const routes = validateRoutes(folder, manifest, input.routes);
  if (manifest.type !== 'external' && manifest.status === 'published') {
    if (!input.hasPage) {
      throw new ResourceValidationError(
        `Resource "${folder}" is published but has no index.astro entry component.`,
      );
    }
    if (manifest.cover && input.coverExists === false) {
      throw new ResourceValidationError(
        `Resource "${folder}" cover file "${manifest.cover}" was not found under its assets directory.`,
      );
    }
  }
  return {
    id: manifest.id,
    folder,
    manifest,
    routes,
  };
}

function compareText(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function buildCatalog(inputs: ResourceInput[]): Catalog {
  const folders = new Set<string>();
  const validated = inputs.map((input) => {
    if (folders.has(input.folder)) {
      throw new ResourceValidationError(`Duplicate resource folder "${input.folder}".`);
    }
    folders.add(input.folder);
    return validateResource(input);
  });

  const resources = validated
    .filter((resource) => resource.manifest.status === 'published')
    .sort((a, b) => Number(isFeatured(b)) - Number(isFeatured(a)) || compareText(a.id, b.id));
  if (resources.filter(isFeatured).length > 1) {
    throw new ResourceValidationError('Only one published resource can be featured.');
  }
  const destinations = new Set<string>();
  for (const { manifest } of resources) {
    if (manifest.type !== 'external') continue;
    const url = new URL(manifest.destination);
    if (url.origin === SITE_ORIGIN || destinations.has(url.href)) {
      throw new ResourceValidationError(
        `Expected a distinct external destination for "${manifest.id}".`,
      );
    }
    destinations.add(url.href);
  }
  return { resources };
}

export function isFeatured({ manifest }: CatalogResource): boolean {
  return manifest.type !== 'external' && manifest.featured === true;
}

export function resourceCardData({ id, manifest }: CatalogResource, locale: Locale) {
  const copy = manifest.locales[locale];
  if (!copy) throw new ResourceValidationError(`Missing ${locale} entry for "${id}".`);
  const href = manifest.type === 'external' ? manifest.destination : localizePath(locale, id);
  return { ...copy, id, href };
}

/** Path relative to the site origin without leading or trailing slashes. */
export function resourcePath(resourceId: string, relativePath: string): string {
  const clean = stripSlashes(relativePath);
  return clean ? `${resourceId}/${clean}` : resourceId;
}

export function resourceLocalePaths(
  resource: CatalogResource,
  relativePath: string,
): Record<Locale, string> {
  return localizedPaths(resourcePath(resource.id, relativePath));
}

export function resourcePageMeta(
  resource: CatalogResource,
  relativePath: string,
  locale: Locale,
): LocalizedText | undefined {
  const clean = stripSlashes(relativePath);
  if (!clean) return resource.manifest.locales[locale];
  return resource.routes.find((route) => route.path === clean)?.locales[locale];
}

export interface SitemapEntry {
  href: string;
  alternates: Partial<Record<Locale, string>>;
}

export const HOME_PATHS = localizedPaths('');

export function buildSitemapEntries(catalog: Catalog): SitemapEntry[] {
  const entries: SitemapEntry[] = LOCALES.map((locale) => ({
    href: HOME_PATHS[locale],
    alternates: HOME_PATHS,
  }));
  for (const resource of catalog.resources) {
    if (resource.manifest.type === 'external') continue;
    for (const path of ['', ...resource.routes.map((route) => route.path)]) {
      const alternates = resourceLocalePaths(resource, path);
      for (const locale of LOCALES) entries.push({ href: alternates[locale], alternates });
    }
  }
  entries.sort((a, b) => compareText(a.href, b.href));
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.href))
      throw new ResourceValidationError(`Duplicate sitemap URL: ${entry.href}`);
    seen.add(entry.href);
  }
  return entries;
}

export function getResource(catalog: Catalog, id: string): CatalogResource | undefined {
  return catalog.resources.find((resource) => resource.id === id);
}
