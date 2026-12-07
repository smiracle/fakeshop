# Steven's Fake Shop

### How to Use
To use the app simply browse here to https://fakeshop-3fbn.onrender.com/

The responsive user interface will allow you to browse and sort a small list of retail products, add items to a shopping cart, and use the checkout UI to place an order.
There is also a visible orders listing that stays persistent since the data is stored externally by MongoDB.

### Tech Used
This app relies on Express JS to host an API server for product and order data. The data is stored in a Mongo database hosted
by Mongo Atlas. The front-end consists of React and Redux for state data manipulation and asyncronous API calls to the
server.

### Local Setup

A .env file with two values, DB and REACT_APP_API need to be set to the mongodb instance and the base url of the app,
respectively.

### Running locally

##### Run the products and orders API locally with
```
npm run server
```

### Run the app locally with
```
npm start
```
