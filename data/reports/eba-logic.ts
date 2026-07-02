import type { ReportLogic } from '@/lib/reports/types';

export const EBA_REPORT_LOGIC: ReportLogic = {
  stress_handling: {
    low: {
      summary: 'You may sometimes find it challenging to manage stress effectively. This is completely normal, and many students experience similar difficulties. Recognizing this is an important first step toward developing better coping strategies.',
      strengths: [
        'You have the capacity for resilience when you feel supported.',
        'Your awareness of stress shows you are in tune with your body and mind.',
        'Being open about stress challenges shows courage and self-awareness.',
      ],
      challenges: [
        'Unexpected problems or multiple tasks piling up may feel overwhelming.',
        'Physical symptoms of stress like headaches or tense muscles may occur.',
        'Finding ways to relax under pressure can be difficult.',
      ],
      advice: 'Stress management is a skill that improves with practice. Start by identifying your personal stress signals and triggers. Simple techniques like deep breathing, physical activity, or talking to someone you trust can make a significant difference.',
      action_steps: [
        'Practice one stress-relief technique daily (deep breathing, stretching, walking).',
        'Identify your top three stress triggers and plan one coping strategy for each.',
        'Create a calm-down routine you can use when stress feels overwhelming.',
      ],
    },
    medium: {
      summary: 'You show developing skills in handling stress. While you may still feel stressed at times, you are building the ability to manage it more effectively. This growth is an important part of your emotional development.',
      strengths: [
        'You have some effective strategies for managing stress.',
        'You can focus on solutions rather than problems in many situations.',
        'You are developing awareness of your stress patterns.',
      ],
      challenges: [
        'Intense stress situations may still feel difficult to handle.',
        'Certain types of stress might be harder for you to manage than others.',
        'Balancing stress management with daily responsibilities is still developing.',
      ],
      advice: 'Continue building on your stress management skills. Pay attention to what helps you feel calmer and make those strategies part of your regular routine. Remember that some stress is normal and can even be helpful when managed well.',
      action_steps: [
        'Build a regular stress-management routine (exercise, hobbies, relaxation).',
        'Practice saying no to commitments that add unnecessary stress.',
        'Seek support from friends, family, or counselors when stress feels too much.',
      ],
    },
    high: {
      summary: 'You demonstrate strong stress-handling abilities, remaining composed and effective even under pressure. Your ability to manage stress well is a genuine asset that will serve you throughout your life.',
      strengths: [
        'You remain composed when faced with unexpected problems.',
        'You have effective ways to manage your stress.',
        'You can focus on solutions rather than problems during stressful times.',
      ],
      challenges: [
        'Even good stress managers have moments of overwhelm.',
        'Supporting others through stress while maintaining your own balance is an ongoing practice.',
        'Recognizing when you need help is an important ongoing skill.',
      ],
      advice: 'Your stress management skills are a genuine strength. Continue nurturing them through regular self-care and by staying connected to supportive people. Remember that helping others manage stress is also valuable, but make sure to take care of yourself first.',
      action_steps: [
        'Share your stress management strategies with peers who might benefit.',
        'Continue developing new techniques for handling increasingly complex stressors.',
        'Use your stress management skills to support others in your community.',
      ],
    },
  },
  emotional_regulation: {
    low: {
      summary: 'Managing emotional reactions can be particularly challenging. You may sometimes feel your emotions are out of control or find it hard to respond rather than react. This is a normal part of development, and there are many strategies that can help.',
      strengths: [
        'You have the capacity for deep emotional experience and sensitivity.',
        'Your emotional intensity shows you care deeply about things that matter to you.',
        'Recognizing that emotional regulation is something you want to work on is itself valuable.',
      ],
      challenges: [
        'Controlling emotional reactions in most situations may feel difficult.',
        'Overreacting to minor issues might happen more than you would like.',
        'Calming down when upset can take time and effort.',
      ],
      advice: 'Emotional regulation is a skill that develops gradually. Start by noticing your emotional patterns without judgment. Simple techniques like pausing before responding, counting to ten, or taking deep breaths can help create space between a trigger and your response.',
      action_steps: [
        'Practice pausing for three seconds before responding when you feel a strong emotion.',
        'Name your emotions specifically (frustrated, disappointed, anxious) rather than just upset.',
        'Create a personal calming routine for when emotions feel overwhelming.',
      ],
    },
    medium: {
      summary: 'You show developing skills in managing your emotional reactions. While you may still have intense emotions at times, you are building the ability to choose how to respond. This emotional growth is an important part of your development.',
      strengths: [
        'You can control your emotional reactions in many situations.',
        'You can calm yourself down when you feel upset.',
        'You are developing the ability to choose your responses.',
      ],
      challenges: [
        'Strong emotions may still sometimes feel out of your control.',
        'Certain situations might trigger reactions that surprise you.',
        'Balancing emotional expression with regulation is still developing.',
      ],
      advice: 'Continue building on your emotional regulation skills. Pay attention to what helps you feel calmer and make those strategies part of your regular routine. Remember that feeling emotions fully while choosing how to respond is a sign of emotional maturity.',
      action_steps: [
        'Identify your top three emotional triggers and plan responses for each.',
        'Practice deep breathing or other calming techniques when you feel upset.',
        'Reflect on one situation each week where you successfully regulated your emotions.',
      ],
    },
    high: {
      summary: 'You demonstrate strong emotional regulation, managing your feelings effectively and choosing your responses thoughtfully. This emotional maturity is a genuine strength that will serve you well in all areas of your life.',
      strengths: [
        'You can control your emotional reactions in most situations.',
        'You can calm yourself down when you feel upset.',
        'You choose how to respond rather than just reacting.',
      ],
      challenges: [
        'Even emotionally regulated people have moments of difficulty.',
        'Maintaining regulation during major life changes requires ongoing attention.',
        'Supporting others emotionally while maintaining your own balance is an ongoing practice.',
      ],
      advice: 'Your emotional regulation is a genuine strength. Continue nurturing it through regular self-care and by staying connected to supportive people. Remember that emotional regulation includes allowing yourself to feel all emotions while choosing how to express and respond to them.',
      action_steps: [
        'Share your emotional regulation strategies with peers who might benefit.',
        'Continue developing new techniques for handling increasingly complex emotional situations.',
        'Use your emotional regulation skills to support and mentor others.',
      ],
    },
  },
  resilience: {
    low: {
      summary: 'Recovering from difficult experiences can sometimes feel challenging. You may find it hard to bounce back from setbacks or tend to dwell on failures. This is a normal part of development, and resilience is a skill that can be built over time.',
      strengths: [
        'You have the capacity for deep reflection and learning from experiences.',
        'Your sensitivity shows you care deeply about outcomes and relationships.',
        'Being honest about resilience challenges shows self-awareness and courage.',
      ],
      challenges: [
        'Bouncing back quickly after difficult experiences may feel hard.',
        'Dwelling on failures for a long time might happen more than you would like.',
        'Seeing setbacks as opportunities to learn can be challenging.',
      ],
      advice: 'Resilience is not about never feeling hurt or disappointed; it is about how you recover and grow from those experiences. Start by acknowledging your feelings without judgment, then look for one small step forward. Remember that every challenge you overcome builds your resilience for the future.',
      action_steps: [
        'After a setback, write down one thing you learned from the experience.',
        'Practice self-compassion by treating yourself as you would treat a good friend.',
        'Build a support network of people you can turn to during difficult times.',
      ],
    },
    medium: {
      summary: 'You show developing resilience, bouncing back from difficulties at a reasonable pace. While you may still struggle with some setbacks, you are building the ability to recover and grow from challenges.',
      strengths: [
        'You can bounce back from most difficulties within a reasonable time.',
        'You see setbacks as opportunities to learn in many situations.',
        'You have some coping strategies that help you recover from tough times.',
      ],
      challenges: [
        'Some types of setbacks may still feel particularly difficult to overcome.',
        'Moving past negative experiences sometimes takes longer than you would like.',
        'Balancing acceptance of difficult feelings with moving forward is still developing.',
      ],
      advice: 'Continue building on your resilience by facing challenges with courage and self-compassion. Pay attention to what helps you recover and make those strategies part of your regular routine. Remember that resilience grows through practice and experience.',
      action_steps: [
        'Reflect on a past challenge and identify what helped you overcome it.',
        'Build a collection of coping strategies that work for you.',
        'Practice accepting difficult feelings while still taking steps forward.',
      ],
    },
    high: {
      summary: 'You demonstrate strong resilience, bouncing back from difficulties and learning from setbacks effectively. Your ability to recover and grow from challenges is a genuine strength that will serve you well throughout your life.',
      strengths: [
        'You bounce back quickly after difficult experiences.',
        'You see setbacks as opportunities to learn and grow.',
        'You have effective coping strategies that help you recover from tough times.',
      ],
      challenges: [
        'Even resilient people have moments of difficulty.',
        'Supporting others through challenges while maintaining your own resilience is an ongoing practice.',
        'Recognizing when you need support is an important ongoing skill.',
      ],
      advice: 'Your resilience is a genuine strength. Continue nurturing it through regular self-care and by staying connected to supportive people. Remember that helping others build resilience is also valuable, but make sure to take care of yourself first.',
      action_steps: [
        'Share your resilience strategies with peers who might benefit.',
        'Continue developing new coping skills for increasingly complex challenges.',
        'Use your resilience to support and mentor others in your community.',
      ],
    },
  },
  emotional_awareness: {
    low: {
      summary: 'Understanding your emotions and their triggers is an important skill that develops over time. You may sometimes find it hard to identify what you are feeling or why. This is completely normal, and there are many ways to build this awareness.',
      strengths: [
        'You have the capacity for deep emotional understanding when you take the time.',
        'Your willingness to learn about your emotions shows maturity and courage.',
        'Being honest about emotional awareness challenges is itself a form of self-awareness.',
      ],
      challenges: [
        'Naming your emotions accurately may feel difficult at times.',
        'Understanding why you feel a certain way can be confusing.',
        'Noticing small changes in your mood throughout the day might not come naturally.',
      ],
      advice: 'Emotional awareness grows through practice and attention. Start by simply noticing your emotions without trying to change them. Give them names and notice when they change. Over time, patterns will emerge that help you understand yourself better.',
      action_steps: [
        'Spend 5 minutes each evening naming the emotions you experienced that day.',
        'When you notice a strong emotion, pause and ask yourself what triggered it.',
        'Keep an emotion journal to track your feelings and their patterns.',
      ],
    },
    medium: {
      summary: 'You show developing emotional awareness, recognizing your feelings and their triggers in many situations. While there is always more to discover, you are building a valuable understanding of your emotional landscape.',
      strengths: [
        'You can accurately name what you are feeling in many situations.',
        'You notice some changes in your mood throughout the day.',
        'You are becoming more aware of your emotional triggers.',
      ],
      challenges: [
        'Sometimes strong emotions can make it harder to understand what you are feeling.',
        'Distinguishing between similar emotions might still be challenging.',
        'Realizing after the fact how you were feeling sometimes happens.',
      ],
      advice: 'Continue building on your emotional awareness by paying attention to your feelings throughout the day. Practice naming your emotions specifically and noticing what triggers them. Your emotional awareness will deepen with consistent effort.',
      action_steps: [
        'Practice naming your emotions with more specific words (not just good or bad).',
        'Notice how your body feels when you experience different emotions.',
        'Reflect on one emotional experience each week to deepen your understanding.',
      ],
    },
    high: {
      summary: 'You demonstrate remarkable emotional awareness, understanding your feelings and their triggers with clarity. This self-knowledge is a powerful tool for navigating relationships, making decisions, and continuing to grow as a person.',
      strengths: [
        'You can accurately name what you are feeling and understand why.',
        'You notice small changes in your mood throughout the day.',
        'You are aware of your emotional triggers and can anticipate your reactions.',
      ],
      challenges: [
        'Even emotionally aware people can be surprised by their reactions.',
        'Maintaining objectivity about your own emotions requires ongoing attention.',
        'Supporting others emotionally while maintaining your own awareness is an ongoing practice.',
      ],
      advice: 'Your emotional awareness is a genuine strength. Continue nurturing it through regular reflection and by staying open to new experiences. Use your emotional intelligence to build stronger relationships and make more intentional choices.',
      action_steps: [
        'Share your emotional awareness insights with a mentor or trusted friend.',
        'Help others develop their emotional awareness through your example.',
        'Continue deepening your understanding through new experiences and challenges.',
      ],
    },
  },
  social_comfort: {
    low: {
      summary: 'Feeling comfortable sharing your emotions with others is an important part of emotional well-being. You may sometimes find it hard to be vulnerable or feel isolated from those around you. This is a normal experience, and there are ways to build more comfort.',
      strengths: [
        'You have the capacity for deep connection when you feel safe.',
        'Your desire for emotional safety shows you understand your needs.',
        'Being honest about social comfort challenges shows courage and self-awareness.',
      ],
      challenges: [
        'Sharing your feelings with trusted people may feel difficult.',
        'Avoiding vulnerability with others might feel safer.',
        'Feeling emotionally safe in your school environment may not always come naturally.',
      ],
      advice: 'Social comfort develops through small, safe steps. Start by sharing minor feelings with people you trust. As you build trust and see positive responses, you will naturally become more comfortable. Remember that vulnerability is a strength, not a weakness.',
      action_steps: [
        'Share one feeling with a trusted friend or family member this week.',
        'Identify one person you feel safe being vulnerable with.',
        'Practice small acts of emotional honesty in low-stakes situations.',
      ],
    },
    medium: {
      summary: 'You show developing comfort with social and emotional connection. While you may not always feel completely at ease sharing your feelings, you are building the ability to connect with others on a deeper level.',
      strengths: [
        'You feel comfortable sharing your feelings with some trusted people.',
        'You feel emotionally safe in many situations.',
        'You can express your emotions honestly without fear of judgment in familiar settings.',
      ],
      challenges: [
        'Showing vulnerability to new people or in new situations may still feel challenging.',
        'Feeling isolated or disconnected sometimes happens.',
        'Balancing openness with appropriate boundaries is still developing.',
      ],
      advice: 'Continue building on your social comfort by expanding your circle of trusted people gradually. Pay attention to what makes you feel safe and seek out those conditions. Remember that emotional connection is a skill that improves with practice.',
      action_steps: [
        'Identify one new person you would like to build deeper connection with.',
        'Practice sharing slightly more personal feelings with trusted friends.',
        'Seek out environments where you feel emotionally safe and supported.',
      ],
    },
    high: {
      summary: 'You demonstrate strong social and emotional comfort, feeling at ease sharing your feelings and connecting with others. Your ability to be vulnerable and create emotional safety is a genuine strength that enriches your relationships.',
      strengths: [
        'You feel comfortable sharing your feelings with trusted people.',
        'You feel emotionally safe in your school environment.',
        'You can express your emotions honestly without fear of judgment.',
      ],
      challenges: [
        'Even socially comfortable people have moments of vulnerability.',
        'Maintaining emotional boundaries while staying open is an ongoing practice.',
        'Supporting others emotionally while maintaining your own comfort is an ongoing balance.',
      ],
      advice: 'Your social comfort is a genuine strength. Continue nurturing it through meaningful connections and by creating safe spaces for others to be vulnerable. Remember that emotional comfort includes knowing when to set boundaries and when to reach out for support.',
      action_steps: [
        'Create safe spaces for others to share their feelings and experiences.',
        'Continue deepening your connections with trusted people.',
        'Use your social comfort to support and mentor others in your community.',
      ],
    },
  },
};

export const EBA_OVERALL_LOGIC = {
  summary: 'Based on your responses across all five dimensions of emotional balance, here is an overview of your emotional well-being profile. Each area shows unique strengths and opportunities for growth.',
  encouragement: 'Remember that emotional well-being is a lifelong journey. Every step you take toward understanding and managing your emotions is progress worth celebrating. Keep believing in yourself and your ability to grow.',
};
