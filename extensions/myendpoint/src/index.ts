import { defineEndpoint } from '@directus/extensions-sdk';


export default defineEndpoint((router, { database }) => {
	router.get('/', (_req, res) => {
		res.send('Hello, World!');
	});

	router.post('/abc/:searchName', (req, res) => {
		const { searchName } = req.params;
		res.send(`The entered searchName is ${searchName}`);
	});

	router.get('/product', async (_req, res) => {
		console.log("this is my pdt called")
		try {
			const products = await database('product').select('*');
			console.log("products")
			res.json(products);
		} catch (error) {
			console.error(error);
			res.status(500).json({ error: 'Failed to fetch products' });
		}
	});

	// custom route to search a product
	router.get('/product/search', async (req, res) => {
	try {
		const { searchName } = req.query;

		if (!searchName) {
			return res.status(400).json({ error: 'Name query parameter is required' });
		}

		const products = await database('product')
			.whereILike('searchName', `%${searchName}%`);

		res.json(products);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: 'failed to search products' });
	}
});

});
