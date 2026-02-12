const fitnessResponses = {
  greeting: "Hi! I'm FitAI, your personal fitness coach. I can help with workouts, nutrition, weight loss, and motivation. What would you like to know?",
  workout: "Here's a great workout plan:\n\n🏋️ Strength Training:\n- Push-ups: 3 sets of 12-15 reps\n- Squats: 3 sets of 15-20 reps\n- Planks: 3 sets of 30-60 seconds\n- Lunges: 3 sets of 10 reps per leg\n\n💪 Remember to warm up for 5-10 minutes before starting!",
  cardio: "Cardio recommendations:\n\n🏃 Beginner: 20-30 min brisk walking\n🚴 Intermediate: 30-45 min cycling or jogging\n🔥 Advanced: 45-60 min running or HIIT\n\nAim for 3-5 sessions per week for best results!",
  nutrition: "Nutrition tips for fitness:\n\n🥗 Eat 5-6 small meals daily\n🍗 Protein: 1.6-2.2g per kg body weight\n🥑 Healthy fats: Nuts, avocado, olive oil\n🍎 Fruits & vegetables: 5+ servings daily\n💧 Water: 2-3 liters per day\n\nAvoid processed foods and sugary drinks!",
  weight: "Weight loss strategy:\n\n✅ Create a 500 calorie deficit daily\n✅ Combine cardio + strength training\n✅ Track your food intake\n✅ Get 7-8 hours of sleep\n✅ Stay consistent for 8-12 weeks\n\nHealthy weight loss is 0.5-1kg per week!",
  motivation: "💪 You're doing amazing! Remember:\n\n✨ Progress over perfection\n✨ Every workout counts\n✨ Consistency beats intensity\n✨ Your only competition is yourself\n\nKeep pushing forward - you've got this! 🔥",
  rest: "Rest and recovery are crucial!\n\n😴 Get 7-9 hours of sleep\n🧘 Take 1-2 rest days per week\n🛁 Try stretching or yoga\n💆 Consider massage or foam rolling\n\nYour muscles grow during rest, not during workouts!",
  default: "I'm here to help with your fitness journey! Ask me about:\n\n💪 Workout plans\n🥗 Nutrition advice\n⚖️ Weight loss tips\n🎯 Goal setting\n🔥 Motivation\n\nWhat would you like to know?"
};

export const chatWithGemini = async (message) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const msg = message.toLowerCase();
  
  if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) return fitnessResponses.greeting;
  if (msg.includes('workout') || msg.includes('exercise') || msg.includes('training')) return fitnessResponses.workout;
  if (msg.includes('cardio') || msg.includes('running') || msg.includes('jogging')) return fitnessResponses.cardio;
  if (msg.includes('food') || msg.includes('nutrition') || msg.includes('diet') || msg.includes('eat') || msg.includes('meal')) return fitnessResponses.nutrition;
  if (msg.includes('weight') || msg.includes('lose') || msg.includes('fat') || msg.includes('slim')) return fitnessResponses.weight;
  if (msg.includes('motivat') || msg.includes('inspire') || msg.includes('tired') || msg.includes('give up')) return fitnessResponses.motivation;
  if (msg.includes('rest') || msg.includes('sleep') || msg.includes('recover') || msg.includes('sore')) return fitnessResponses.rest;
  
  return fitnessResponses.default;
};
