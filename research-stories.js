// The two single-screen prototypes have their own editorial selection.
export function researchStories(promos) {
  const { statusIcons } = promos[0];
  function menuStory(id, title, alt) {
    return {
      id, title, alt, statusIcons,
      storyClose: 'assets/stories/story-close.svg',
      thumb: `assets/stories/${id}-thumb.webp`,
      story: `assets/stories/${id}.webp`,
      storyAction: { label: 'Заказать', top: 81.8, height: 7.2 }
    };
  }

  const rolls = menuStory('akira-set', 'Роллы на компанию',
    'В сете «Акира» — 900 г роллов. Выбирайте любимые и делитесь!');
  const ramen = menuStory('duck-ramen', 'Пора на рамен',
    'Горячий бульон, лапша и ломтики утиной грудки. Добавим к обеду?');
  const tea = menuStory('tea-warm-evening', 'Тёплый вечер',
    'Малина, вишня, лимон и корица. Согреемся за чашкой чая?');

  return [...promos.map(promo => promo.id === 'birthday' ? rolls : promo), ramen, tea];
}
