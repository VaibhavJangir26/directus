// extensions/hooks/my-product-hook/index.js
const { defineHook } = require('@directus/extensions-sdk');

module.exports = defineHook(({ filter, action }, { services, database }) => {
  const { ItemsService } = services;

  // filter runs before item is created can modify the payload
  filter('items.create', async (input, { collection }) => {
    console.log('[hook][filter] items.create', { collection, input });

    if (collection === 'product') {
      // mutate input to set status before insert
      input.status = 'Published';
    }

    // filter must return the possibly modified input
    return input;
  });


  filter('items.products.create', async (input) => {
    console.log('Creating the pdt');
    return input;
});

action('items.products.create', async ({ payload }) => {
    console.log('pdt created', payload);
});

action('items.products.delete', async ({ payload }) => {
    console.log('pdt deleted', payload);
});

  


});
