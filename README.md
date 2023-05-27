# Steven's Fake Shop

This app uses Express JS to host an api server for product and order data. The data is stored in a Mongo database hosted
by Mongo Atlas. The front-end consists of React and Redux for state data manipulation and asyncronous API calls to the
server.

### Local Setup

A .env file with two values, DB and REACT_APP_API need to be set to the mongodb instance and the base url of the app,
respectively.

### Running locally

#### Run the API locally with

nodemon server.js

#### Run the products and orders API locally with

```
npm run server
```

### Run the app locally with

```
npm start
```
