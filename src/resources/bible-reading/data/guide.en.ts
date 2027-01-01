import { b, list, note, para, quote, type MeditationGuideContent } from './guide-types';

// Converted from Fruitful-Tools/bible-reading-2026: src/pages/MeditationGuide.tsx (en).
export const guide: MeditationGuideContent = {
  methods: [
    {
      id: 'lectio-divina',
      title: 'Lectio Divina (Anchor Scripture Method)',
      intro:
        'In the vast ocean of Scripture, find an "anchor point" to stand on and rest. Lectio Divina is the oldest Bible reading tradition in church history. The core strategy is "Select and Stay." Beginners often try to digest the entire chapter, leading to overload. The key is: read the whole chapter to find that one verse "written for you."',
      timeHeading: 'Time Framework (15 minutes total)',
      steps: [
        {
          id: 'statio',
          name: 'Prepare (Statio)',
          time: '1 min',
          action: 'Silent tuning',
          blocks: [
            para(
              'Deep breathing, shift focus from external matters inward, invite the Holy Spirit to be present.',
            ),
          ],
        },
        {
          id: 'survey',
          name: 'Scan (Survey)',
          time: '5 min',
          action: 'Read chapter',
          blocks: [
            para(
              "Read the assigned chapter at normal pace, aloud if possible. Don't try to understand every theological detail.",
            ),
            para(
              'Read like walking across a beach with a metal detector, maintaining "sensitive attention." When you feel touched, attracted, comforted, or even stung by a word or phrase—that\'s the "Shimmering Point."',
            ),
            para(
              'Meditation is about relationship, not academics. If multiple verses move you, choose the strongest one intuitively.',
            ),
          ],
        },
        {
          id: 'selection',
          name: 'Lock (Selection)',
          time: '1 min',
          action: 'Find the light',
          blocks: [
            para(
              "With the Holy Spirit's help, intuitively choose one verse as today's spiritual food. Set aside other verses and focus on this 'anchor point'.",
            ),
          ],
        },
        {
          id: 'immersion',
          name: 'Soak (Immersion)',
          time: '8 min',
          action: 'Meditate & Pray',
          blocks: [
            para('Practice four movements on this verse:'),
            para(
              b('Read:'),
              ' Read the verse aloud softly, repeat 3-5 times. Let sound guide hearing, let hearing guide the heart.',
            ),
            note('Emphasis shifting (using "The Lord is my shepherd"):'),
            list(
              ['"', b('THE LORD'), ' is my shepherd" (focus on God\'s nature)'],
              ['"The Lord is ', b('MY'), ' shepherd" (focus on personal relationship)'],
              ['"The Lord is my ', b('SHEPHERD'), '" (focus on God\'s role)'],
            ),
            para(
              b('Meditate:'),
              ' Ask yourself: "Why does this word attract me? What is God saying to my current life situation through this verse?" This isn\'t Bible study—it\'s letting Scripture dialogue with your life.',
            ),
            para(
              b('Pray:'),
              ' Turn Scripture into prayer. Transform your insight into direct dialogue with God. If the verse is about a shepherd, pray: "Lord, I admit I feel lacking financially. Please be my shepherd and guide my heart." Let Scripture become your prayer vocabulary.',
            ),
            para(
              b('Rest:'),
              ' In the final 1-2 minutes, stop speaking, even stop thinking. Simply be in God\'s presence, enjoying the sense of His nearness that the verse brings. This is "tasting the Lord\'s goodness"—the hardest yet most needed step for modern people.',
            ),
          ],
        },
      ],
      tipsHeading: 'Teaching Tips & Troubleshooting',
      tips: [
        {
          problem: 'Problem: The whole chapter feels flat',
          solution:
            'Solution: This isn\'t a competition. You don\'t need the "best" verse—just a "clear" one. You can even always choose the first or last verse of the chapter. God often speaks through obedience.',
        },
        {
          problem: 'Problem: Distraction',
          solution:
            'Solution: Treat distractions as "visitors"—acknowledge them with a nod, then let them leave. Return to your anchor verse.',
        },
      ],
    },
    {
      id: 'ignatian',
      title: 'Ignatian Contemplation (Sensory Narrative Method)',
      intro:
        'Travel through time and space, immerse yourself in biblical scenes, interact with Jesus or biblical characters, "see with your own eyes" and "experience firsthand." This method originates from the Spiritual Exercises of St. Ignatian of Loyola, founder of the Jesuits in the 16th century. This is a highly "incarnational" approach to Scripture reading. For many beginners, the Bible is often a doctrinal ancient book; the Sensory Narrative Method transforms the Bible into a "3D movie," turning readers from observers into participants.',
      timeHeading: 'Time Framework (15 minutes total)',
      steps: [
        {
          id: 'review',
          name: 'Review',
          time: '3 min',
          action: 'Grasp the plot',
          blocks: [
            para(
              'Quickly read the entire chapter, understand the story context, and select a specific scene.',
            ),
            para(
              'For example, reading Mark chapter 4, which may contain multiple parables and the story of Jesus calming the storm. Beginners cannot contemplate all events simultaneously. Choose the most vivid segment, such as "Jesus was in the stern, sleeping on a cushion" (Mark 4:38). At this moment, the breadth of reading (entire chapter) narrows to a specific time-space slice.',
            ),
          ],
        },
        {
          id: 'composition',
          name: 'Composition',
          time: '3 min',
          action: 'Use five senses',
          blocks: [
            para(
              'This is the most unique aspect of this method. Close your eyes and set up the scene like a film director. This is not fantasy, but allowing the Holy Spirit to bring Scripture alive through imagination.',
            ),
            list(
              [
                b('Visual:'),
                " How high are the waves on the Sea of Galilee? Is the sky pitch black? What color is the boat's wood?",
              ],
              [
                b('Auditory:'),
                " The howling wind, the disciples' terrified screams, the creaking of the boat being struck by waves.",
              ],
              [
                b('Smell/Touch:'),
                ' Can you smell the salt of the sea? Feel the sting of cold wind on your face? Feel the violent rocking of the boat?',
              ],
            ),
            para(
              'This step helps readers move from a state of rational detachment to an emotional, present state.',
            ),
          ],
        },
        {
          id: 'participation',
          name: 'Participation',
          time: '5 min',
          action: 'Enter the role',
          blocks: [
            para(
              'Place yourself in this scene. You can choose to become one of the disciples, a passenger on the boat, or even the boat itself.',
            ),
            list(
              [
                b('Observe actions:'),
                " Watch Jesus's face sleeping peacefully amid the storm. What is His expression like? Serene? Tired?",
              ],
              [
                b('Experience emotions:'),
                " Feel the disciples' fear—that desperation of imminent death. Contrast it with Jesus's calm.",
              ],
              [
                b('Interact:'),
                ' In your imagination, after Jesus wakes and rebukes the storm, He turns to look at you. What is His gaze like? What does He say to you?',
              ],
            ),
            para(
              'In this process, Scripture is no longer text but living experience. Theological concepts (like "peace") transform into concrete experiences.',
            ),
          ],
        },
        {
          id: 'colloquy',
          name: 'Colloquy',
          time: '4 min',
          action: 'Friend-to-friend talk',
          blocks: [
            para(
              'After the imagination ends, don\'t jump out immediately. Maintain the warmth of emotion and speak directly with Jesus. Ignatius suggests this conversation should be as natural as "friend speaking to friend."',
            ),
            quote(
              'For example: "Lord, I was really scared on that boat just now. I realize the storms in my life make me just as afraid. But I saw You sleeping so peacefully—I want to have that kind of faith."',
            ),
            para(
              'This kind of prayer flows naturally from experience and often has deeper transformative power than rational prayer.',
            ),
          ],
        },
      ],
      tipsHeading: 'Teaching Tips & Troubleshooting',
      tips: [
        {
          problem: 'Problem: "I have no imagination, I see nothing when I close my eyes."',
          solution:
            'Solution: Emphasize that "imagination" doesn\'t equal "visualization." Some people are auditory or tactile. If you can\'t see images, focus on "hearing" sounds in the scene or "feeling" the atmosphere. The key is focusing on the emotional authenticity of the story, not the HD quality of the images.',
        },
        {
          problem: 'Problem: Worried this is "random thinking" or unbiblical.',
          solution:
            'Solution: Teach believers this is "Sanctified Imagination." As long as the scene doesn\'t contradict biblical truth (e.g., imagining Jesus sinning) and the result leads toward loving God, loving others, and peace, this is the Holy Spirit using our imagination.',
        },
      ],
    },
  ],
};
