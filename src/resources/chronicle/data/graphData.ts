export interface GraphNode {
  id: string;
  label: string;
  group: 'King' | 'Prophet' | 'Book';
  subgroup: 'United' | 'Israel' | 'Judah' | 'Major Prophet' | 'Minor Prophet' | 'Historical Prophet' | 'Book';
}

export interface GraphLink {
  source: string;
  target: string;
  type: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

// Import the comprehensive graph data
import graphDataJson from './bible_graph_data_final.json';

// Familial relations based on biblical genealogy
const familialLinks: GraphLink[] = [
  // United Kingdom
  { source: "Saul (United)", target: "Ish-bosheth (United)", type: "Family (Father)" },
  { source: "David (United)", target: "Solomon (United)", type: "Family (Father)" },
  
  // Judah lineage
  { source: "Solomon (United)", target: "Rehoboam (Judah)", type: "Family (Father)" },
  { source: "Rehoboam (Judah)", target: "Abijam (Judah)", type: "Family (Father)" },
  { source: "Abijam (Judah)", target: "Asa (Judah)", type: "Family (Father)" },
  { source: "Asa (Judah)", target: "Jehoshaphat (Judah)", type: "Family (Father)" },
  { source: "Jehoshaphat (Judah)", target: "Jehoram (Judah)", type: "Family (Father)" },
  { source: "Jehoram (Judah)", target: "Ahaziah (Judah)", type: "Family (Father)" },
  { source: "Ahaziah (Judah)", target: "Joash (Judah)", type: "Family (Father)" },
  { source: "Joash (Judah)", target: "Amaziah (Judah)", type: "Family (Father)" },
  { source: "Amaziah (Judah)", target: "Uzziah (Judah)", type: "Family (Father)" },
  { source: "Uzziah (Judah)", target: "Jotham (Judah)", type: "Family (Father)" },
  { source: "Jotham (Judah)", target: "Ahaz (Judah)", type: "Family (Father)" },
  { source: "Ahaz (Judah)", target: "Hezekiah (Judah)", type: "Family (Father)" },
  { source: "Hezekiah (Judah)", target: "Manasseh (Judah)", type: "Family (Father)" },
  { source: "Manasseh (Judah)", target: "Amon (Judah)", type: "Family (Father)" },
  { source: "Amon (Judah)", target: "Josiah (Judah)", type: "Family (Father)" },
  { source: "Josiah (Judah)", target: "Jehoahaz (Judah)", type: "Family (Father)" },
  { source: "Josiah (Judah)", target: "Jehoiakim (Judah)", type: "Family (Father)" },
  { source: "Josiah (Judah)", target: "Zedekiah (Judah)", type: "Family (Father)" },
  { source: "Jehoiakim (Judah)", target: "Jehoiachin (Judah)", type: "Family (Father)" },
  
  // Athaliah was mother (wife of Jehoram), not in direct male line
  { source: "Ahab (Israel)", target: "Athaliah (Judah)", type: "Family (Father)" },
  
  // Israel lineage
  { source: "Jeroboam I (Israel)", target: "Nadab (Israel)", type: "Family (Father)" },
  { source: "Baasha (Israel)", target: "Elah (Israel)", type: "Family (Father)" },
  { source: "Omri (Israel)", target: "Ahab (Israel)", type: "Family (Father)" },
  { source: "Ahab (Israel)", target: "Ahaziah (Israel)", type: "Family (Father)" },
  { source: "Ahab (Israel)", target: "Joram (Israel)", type: "Family (Father)" },
  { source: "Jehu (Israel)", target: "Jehoahaz (Israel)", type: "Family (Father)" },
  { source: "Jehoahaz (Israel)", target: "Jehoash (Israel)", type: "Family (Father)" },
  { source: "Jehoash (Israel)", target: "Jeroboam II (Israel)", type: "Family (Father)" },
  { source: "Jeroboam II (Israel)", target: "Zechariah (Israel)", type: "Family (Father)" },
  { source: "Menahem (Israel)", target: "Pekahiah (Israel)", type: "Family (Father)" },
  
  // Grandfather relations (selected notable ones)
  { source: "David (United)", target: "Rehoboam (Judah)", type: "Family (Grandfather)" },
  { source: "Solomon (United)", target: "Abijam (Judah)", type: "Family (Grandfather)" },
  { source: "Jehu (Israel)", target: "Jehoash (Israel)", type: "Family (Grandfather)" },
  { source: "Amon (Judah)", target: "Jehoahaz (Judah)", type: "Family (Grandfather)" },
  { source: "Amon (Judah)", target: "Jehoiakim (Judah)", type: "Family (Grandfather)" },
  
  // Uncle relations
  { source: "Jehoahaz (Judah)", target: "Jehoiachin (Judah)", type: "Family (Uncle)" },
  { source: "Zedekiah (Judah)", target: "Jehoiachin (Judah)", type: "Family (Uncle)" },
  
  // Prophet familial relations
  { source: "Hanani", target: "Jehu s. Hanani", type: "Family (Father)" },
];

// Missing prophetic book nodes
const missingBookNodes: GraphNode[] = [
  { id: "Zephaniah (Book)", label: "Zephaniah", group: "Book", subgroup: "Book" },
  { id: "Joel (Book)", label: "Joel", group: "Book", subgroup: "Book" },
  { id: "Amos (Book)", label: "Amos", group: "Book", subgroup: "Book" },
  { id: "Obadiah (Book)", label: "Obadiah", group: "Book", subgroup: "Book" },
  { id: "Jonah (Book)", label: "Jonah", group: "Book", subgroup: "Book" },
  { id: "Nahum (Book)", label: "Nahum", group: "Book", subgroup: "Book" },
  { id: "Habakkuk (Book)", label: "Habakkuk", group: "Book", subgroup: "Book" },
  { id: "Haggai (Book)", label: "Haggai", group: "Book", subgroup: "Book" },
  { id: "Daniel (Book)", label: "Daniel", group: "Book", subgroup: "Book" },
];

// Prophet-Book links (each prophet mentioned in their own book)
const prophetBookLinks: GraphLink[] = [
  { source: "Zephaniah", target: "Zephaniah (Book)", type: "Prophet-Book" },
  { source: "Joel", target: "Joel (Book)", type: "Prophet-Book" },
  { source: "Amos", target: "Amos (Book)", type: "Prophet-Book" },
  { source: "Obadiah", target: "Obadiah (Book)", type: "Prophet-Book" },
  { source: "Jonah", target: "Jonah (Book)", type: "Prophet-Book" },
  { source: "Nahum", target: "Nahum (Book)", type: "Prophet-Book" },
  { source: "Habakkuk", target: "Habakkuk (Book)", type: "Prophet-Book" },
  { source: "Haggai", target: "Haggai (Book)", type: "Prophet-Book" },
  { source: "Daniel", target: "Daniel (Book)", type: "Prophet-Book" },
  // Existing book nodes - add prophet links
  { source: "Hosea", target: "Hosea", type: "Prophet-Book" },
  { source: "Isaiah", target: "Isaiah", type: "Prophet-Book" },
  { source: "Micah", target: "Micah", type: "Prophet-Book" },
  { source: "Jeremiah", target: "Jeremiah", type: "Prophet-Book" },
  { source: "Ezekiel", target: "Ezekiel", type: "Prophet-Book" },
  { source: "Zechariah", target: "Zechariah", type: "Prophet-Book" },
  { source: "Malachi", target: "Malachi", type: "Prophet-Book" },
];

// Combine the imported data with familial links, missing books, and prophet-book links
export const graphData: GraphData = {
  nodes: [...(graphDataJson.nodes as GraphNode[]), ...missingBookNodes],
  links: [...(graphDataJson.links as GraphLink[]), ...familialLinks, ...prophetBookLinks]
};

// Edge type categories for filtering
export type EdgeCategory = 'family' | 'overlap' | 'associated' | 'mentioned';

export const getEdgeCategory = (type: string): EdgeCategory => {
  if (type.includes('Family')) return 'family';
  if (type.includes('Overlap')) return 'overlap';
  if (type.includes('Associated')) return 'associated';
  if (type.includes('Mentioned') || type.includes('Book')) return 'mentioned';
  return 'overlap';
};
