import type { ReportLogic } from '@/lib/reports/types';

export const PDA_REPORT_LOGIC: ReportLogic = {
  confidence: {
    low: {
      summary: 'You may sometimes find it challenging to speak up or express yourself in front of others. This is completely normal, and many students experience similar feelings. Building confidence is a journey, and recognizing this is already a great first step.',
      strengths: [
        'You have a thoughtful approach to communication, often considering your words carefully.',
        'Your ability to listen and observe shows maturity beyond your years.',
        'You have unique perspectives that are worth sharing when you feel ready.',
      ],
      challenges: [
        'Speaking up in groups or class settings may feel uncomfortable or nerve-wracking.',
        'You might sometimes hold back your ideas due to fear of judgment.',
        'Expressing opinions when others disagree can feel particularly difficult.',
      ],
      advice: 'Building confidence is a gradual process that starts with small, safe steps. Practice expressing yourself in comfortable settings first, like with close friends or family. Remember that every small step forward is progress worth celebrating.',
      action_steps: [
        'Practice sharing one opinion daily in low-stakes conversations.',
        'Set a goal to ask one question in class each week.',
        'Keep a journal of times you successfully expressed yourself.',
      ],
    },
    medium: {
      summary: 'You show a developing sense of confidence in expressing yourself. While you may feel comfortable in many situations, there are still moments where you might hesitate. This balanced awareness is a strength that will serve you well as you continue to grow.',
      strengths: [
        'You can express your thoughts clearly in most familiar settings.',
        'You show willingness to share ideas when you feel prepared.',
        'Your confidence grows as you become more comfortable with a topic or group.',
      ],
      challenges: [
        'High-pressure situations like presentations may still feel challenging.',
        'You might occasionally second-guess yourself before speaking up.',
        'Expressing disagreement with authority figures can be uncomfortable.',
      ],
      advice: 'You are on a positive trajectory with your confidence. Focus on challenging yourself slightly beyond your comfort zone in supportive environments. Celebrate your successes and learn from moments that feel difficult.',
      action_steps: [
        'Volunteer for one group presentation or speech this term.',
        'Practice assertive communication in everyday conversations.',
        'Reflect on a time you spoke up successfully and build on that experience.',
      ],
    },
    high: {
      summary: 'You demonstrate strong confidence in expressing yourself across various situations. Your ability to communicate your thoughts and stand by your opinions shows real maturity. This confidence is a valuable asset that will help you in academics, relationships, and future endeavors.',
      strengths: [
        'You express your thoughts clearly and confidently in most settings.',
        'You can stand by your opinions even when others disagree.',
        'Your presence and communication style naturally engage others.',
      ],
      challenges: [
        'Even confident communicators sometimes face moments of self-doubt.',
        'Maintaining confidence while remaining open to others perspectives is an ongoing balance.',
        'High-stakes situations may still test your composure.',
      ],
      advice: 'Your confidence is a genuine strength. Continue to nurture it while remaining open to growth. Remember that true confidence includes the ability to listen, learn, and adapt your perspective when presented with new information.',
      action_steps: [
        'Mentor a peer who is working on building their own confidence.',
        'Take on a leadership role in a school activity or project.',
        'Continue practicing active listening alongside confident expression.',
      ],
    },
  },
  self_awareness: {
    low: {
      summary: 'Understanding ourselves is a lifelong journey, and everyone develops at their own pace. You may sometimes find it challenging to identify your feelings or understand why you behave in certain ways. This awareness can be built with practice and patience.',
      strengths: [
        'You have the capacity for deep reflection when you take the time.',
        'Your experiences provide rich material for self-discovery.',
        'Being open to learning about yourself is itself a sign of self-awareness.',
      ],
      challenges: [
        'Identifying your strengths and weaknesses may feel difficult at times.',
        'Understanding why you react certain ways in different situations can be confusing.',
        'Recognizing how your actions affect others might not always come naturally.',
      ],
      advice: 'Self-awareness grows through reflection and honest observation. Start by paying attention to your emotions in different situations. Ask trusted friends or family for their perspectives. Over time, patterns will emerge that help you understand yourself better.',
      action_steps: [
        'Spend 5 minutes each evening reflecting on your day and emotions.',
        'Ask a trusted friend or family member for honest feedback about your strengths.',
        'Keep an emotion journal to track your feelings and their triggers.',
      ],
    },
    medium: {
      summary: 'You show a growing understanding of yourself and your patterns. While there is always more to discover, you have developed the ability to reflect on your experiences and learn from them. This self-awareness is a valuable foundation for personal growth.',
      strengths: [
        'You can identify your main strengths and areas where you want to improve.',
        'You recognize your emotional patterns in many situations.',
        'Your willingness to reflect shows maturity and growth mindset.',
      ],
      challenges: [
        'Sometimes strong emotions can make it harder to see yourself clearly.',
        'Understanding the full impact of your actions on others is still developing.',
        'Certain situations may trigger reactions you don fully understand yet.',
      ],
      advice: 'Continue building on your self-awareness by seeking out new perspectives and being open to feedback. Practice pausing before reacting to give yourself time to understand your emotions. Your self-awareness will deepen with consistent effort.',
      action_steps: [
        'Practice naming your emotions specifically (not just good or bad).',
        'Seek feedback from peers and teachers about how you come across.',
        'Reflect on one challenging situation each week to understand your patterns.',
      ],
    },
    high: {
      summary: 'You demonstrate remarkable self-awareness for your age. Understanding your strengths, weaknesses, and emotional patterns gives you a powerful foundation for growth. This self-knowledge helps you navigate relationships, make better decisions, and continue developing as a person.',
      strengths: [
        'You have a clear understanding of your strengths and areas for growth.',
        'You can identify your emotions and understand their triggers.',
        'Your self-awareness helps you build stronger relationships with others.',
      ],
      challenges: [
        'Even highly self-aware people can be caught off guard by intense emotions.',
        'Balancing self-reflection with action is an ongoing practice.',
        'Maintaining objectivity about yourself requires continuous effort.',
      ],
      advice: 'Your self-awareness is a genuine strength. Continue nurturing it through regular reflection and by staying open to feedback. Use your self-knowledge to make intentional choices about how you spend your time and energy.',
      action_steps: [
        'Share your self-awareness insights with a mentor or counselor.',
        'Help others develop their self-awareness through your example.',
        'Continue deepening your understanding through new experiences and challenges.',
      ],
    },
  },
  decision_making: {
    low: {
      summary: 'Making decisions can sometimes feel overwhelming, especially when the stakes feel high. Many students struggle with decision-making, and recognizing this is the first step toward building this important life skill.',
      strengths: [
        'You have the capacity for careful thought when you feel supported.',
        'Your desire to make good decisions shows you care about outcomes.',
        'Starting to recognize your decision patterns is itself valuable progress.',
      ],
      challenges: [
        'Decisions may feel overwhelming, especially when there are many options.',
        'You might sometimes make choices impulsively without considering all factors.',
        'Relying on others to make decisions for you may feel more comfortable.',
      ],
      advice: 'Decision-making is a skill that improves with practice. Start with small, low-stakes decisions to build your confidence. Remember that most decisions are reversible, and even wrong choices teach us valuable lessons.',
      action_steps: [
        'Practice making one small decision each day without asking for help.',
        'Before deciding, list two pros and two cons for each option.',
        'Reflect on one past decision to understand what you learned from it.',
      ],
    },
    medium: {
      summary: 'You are developing a balanced approach to making decisions. While you may sometimes feel uncertain, you generally take time to think through your choices. Building on this foundation will help you make increasingly confident decisions.',
      strengths: [
        'You generally take time to consider your options before deciding.',
        'You can weigh pros and cons in most situations.',
        'You show growing confidence in your ability to make good choices.',
      ],
      challenges: [
        'High-pressure decisions may still feel challenging.',
        'You might sometimes overthink decisions, leading to stress.',
        'Balancing speed and thoughtfulness in decision-making is still developing.',
      ],
      advice: 'Trust yourself more as you continue to develop your decision-making skills. Set reasonable time limits for decisions to avoid overthinking. Remember that good enough is often better than perfect when it comes to everyday choices.',
      action_steps: [
        'Set a reasonable time limit for making decisions and stick to it.',
        'After making a decision, write down what went well and what you learned.',
        'Practice making quick decisions in low-stakes situations.',
      ],
    },
    high: {
      summary: 'You demonstrate strong decision-making skills, balancing careful thought with timely action. Your ability to consider consequences and make confident choices will serve you well throughout your life. This is a genuinely valuable skill.',
      strengths: [
        'You think carefully before making important choices.',
        'You can weigh pros and cons effectively.',
        'You feel confident in the decisions you make and learn from outcomes.',
      ],
      challenges: [
        'Even good decision-makers sometimes face choices with no clear right answer.',
        'Balancing speed and thoroughness requires ongoing attention.',
        'Maintaining confidence when decisions don turn out as expected is an ongoing practice.',
      ],
      advice: 'Continue developing your decision-making skills by taking on increasingly complex challenges. Remember that the best decision-makers also know when to seek advice and when to trust their instincts.',
      action_steps: [
        'Mentor peers who are working on developing their decision-making skills.',
        'Take on leadership roles that require making decisions for a group.',
        'Reflect on your decision-making process to identify areas for continued growth.',
      ],
    },
  },
  emotional_balance: {
    low: {
      summary: 'Managing emotions can be particularly challenging during the teenage years. You may sometimes feel your emotions are overwhelming or hard to control. This is a normal part of development, and there are many strategies that can help you find more balance.',
      strengths: [
        'You have the capacity for deep emotional experience, which is a form of sensitivity and awareness.',
        'Your emotional intensity shows you care deeply about things that matter to you.',
        'Recognizing that emotional balance is something you want to work on is itself valuable.',
      ],
      challenges: [
        'Staying calm when things don go as planned may feel difficult.',
        'Small frustrations might sometimes feel bigger than they are.',
        'Recovering quickly from setbacks or disappointments can be challenging.',
      ],
      advice: 'Emotional balance is something everyone works on throughout their lives. Start by noticing your emotional patterns without judgment. Simple techniques like deep breathing, counting to ten, or taking a short walk can help create space between a trigger and your response.',
      action_steps: [
        'Practice one calming technique (like deep breathing) each day.',
        'When you notice a strong emotion, pause and name it before reacting.',
        'Create a personal calm-down plan for when you feel overwhelmed.',
      ],
    },
    medium: {
      summary: 'You show developing skills in managing your emotions. While you may still experience strong feelings, you are building the ability to handle them constructively. This emotional growth is an important part of your personal development.',
      strengths: [
        'You can manage your emotions reasonably well in many situations.',
        'You recover from setbacks at a reasonable pace.',
        'You are developing strategies for handling stress and frustration.',
      ],
      challenges: [
        'Intense emotions may still sometimes feel difficult to control.',
        'Certain situations or people might trigger stronger reactions than you expect.',
        'Balancing emotional expression with emotional regulation is still developing.',
      ],
      advice: 'Continue building on your emotional management skills. Pay attention to what triggers your strongest emotions and develop specific strategies for those situations. Remember that feeling emotions fully while choosing how to respond is a sign of emotional maturity.',
      action_steps: [
        'Identify your top three emotional triggers and plan responses for each.',
        'Practice pausing for three seconds before responding when upset.',
        'Build a routine that includes activities that help you decompress.',
      ],
    },
    high: {
      summary: 'You demonstrate strong emotional balance, managing your feelings effectively even in challenging situations. Your ability to stay composed and recover quickly from setbacks shows real emotional maturity. This is a genuine strength that will serve you well.',
      strengths: [
        'You stay calm and composed even when things don go as planned.',
        'You can manage your emotions effectively during stressful situations.',
        'You recover quickly from setbacks and disappointments.',
      ],
      challenges: [
        'Even emotionally balanced people have moments of difficulty.',
        'Maintaining balance during major life changes requires ongoing attention.',
        'Supporting others emotionally while maintaining your own balance is a delicate balance.',
      ],
      advice: 'Your emotional balance is a genuine strength. Continue nurturing it through regular self-care and by staying connected to supportive people. Remember that emotional balance includes allowing yourself to feel all emotions while choosing how to respond to them.',
      action_steps: [
        'Share your emotional management strategies with peers who might benefit.',
        'Continue developing new techniques for handling increasingly complex situations.',
        'Use your emotional balance to support and mentor others.',
      ],
    },
  },
  drive: {
    low: {
      summary: 'Feeling uncertain about goals or motivation is common during the teenage years. You may sometimes struggle to find direction or give up when things get difficult. This is a normal part of figuring out who you are and what matters to you.',
      strengths: [
        'You have the potential for great determination when you find something that truly matters to you.',
        'Your current exploration is part of finding your authentic path.',
        'Being honest about your uncertainty shows self-awareness and courage.',
      ],
      challenges: [
        'Setting clear goals for the future may feel overwhelming or unclear.',
        'You might sometimes give up when things get difficult.',
        'Finding motivation for long-term goals can feel challenging.',
      ],
      advice: 'Drive and motivation often come from connecting with something that truly matters to you. Experiment with different activities and subjects to discover what ignites your passion. Start with small, achievable goals to build momentum.',
      action_steps: [
        'Set one small, achievable goal for this week and celebrate when you complete it.',
        'Try one new activity or subject to discover what interests you.',
        'Talk to someone you admire about what motivates them.',
      ],
    },
    medium: {
      summary: 'You show developing drive and direction in your life. While you may not always feel perfectly motivated, you are taking steps toward understanding your goals and working toward them. This growing sense of purpose is valuable.',
      strengths: [
        'You can set goals and work toward them with reasonable consistency.',
        'You show motivation in areas that interest you.',
        'You are developing persistence and resilience.',
      ],
      challenges: [
        'Maintaining motivation for long-term goals can be difficult.',
        'You might sometimes feel uncertain about your future direction.',
        'Balancing short-term desires with long-term goals is still developing.',
      ],
      advice: 'Continue building on your drive by connecting your daily actions to your larger goals. Find ways to make progress visible and celebrate your achievements along the way. Remember that motivation often follows action, not the other way around.',
      action_steps: [
        'Write down three things you want to achieve this month.',
        'Break one large goal into smaller, manageable steps.',
        'Find an accountability partner to share your goals with.',
      ],
    },
    high: {
      summary: 'You demonstrate strong drive and clear direction in your life. Your ability to set goals, stay motivated, and work toward your future shows remarkable maturity and determination. This drive will serve you well in all areas of your life.',
      strengths: [
        'You set clear goals and take proactive steps to achieve them.',
        'You stay motivated even when working toward long-term objectives.',
        'Your determination and persistence are genuine strengths.',
      ],
      challenges: [
        'Even highly driven people sometimes need to adjust their goals.',
        'Balancing ambition with self-care requires ongoing attention.',
        'Maintaining drive through setbacks and disappointments is an ongoing practice.',
      ],
      advice: 'Your drive is a genuine strength. Continue nurturing it while also learning to be flexible when circumstances change. Remember that the most successful people combine determination with the wisdom to adapt their approach when needed.',
      action_steps: [
        'Mentor peers who are working on developing their own drive and motivation.',
        'Take on increasingly challenging goals that push your growth edge.',
        'Regularly review and adjust your goals to ensure they still align with your values.',
      ],
    },
  },
};

export const PDA_OVERALL_LOGIC = {
  summary: 'Based on your responses across all five dimensions, here is an overview of your personality development profile. Each area shows unique strengths and opportunities for growth.',
  encouragement: 'Remember that personal growth is a lifelong journey. Every step you take, no matter how small, is progress worth celebrating. Keep believing in yourself and your ability to grow.',
};
