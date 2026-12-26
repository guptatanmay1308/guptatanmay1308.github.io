const campaignFilter = document.querySelector('#email-type');
if (campaignFilter) {
  const campaigns = [...document.querySelectorAll('.email-sample')];
  const count = document.querySelector('#email-count');
  campaignFilter.closest('label').hidden = false;
  campaignFilter.addEventListener('change', () => {
    let visible = 0;
    for (const campaign of campaigns) {
      campaign.hidden = Boolean(campaignFilter.value && campaign.dataset.campaign !== campaignFilter.value);
      if (!campaign.hidden) visible++;
    }
    count.textContent = `${visible} campaign samples shown`;
  });
}
