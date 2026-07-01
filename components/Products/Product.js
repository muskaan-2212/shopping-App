import React, { Component } from 'react';
import img1 from '../images/img1.jpg';
import img2 from '../images/img2.jpg';
import img3 from '../images/img3.jpg';
import img4 from '../images/img4.jpg';
import img5 from '../images/img5.jpg';
import img6 from '../images/img6.jpg';
import './Product.css';

const products = [
    
    
	{
		item: (
			<img className="product-image" src={img1} alt="Pizza" />
		),
		name: 'Pizza',
		price: 500
	},
   
	{
		item: (
			<img className="product-image" src={img2} alt="Manchurian" />
		),
		name: 'Manchurian',
		price: 200
	},
	{
		item: (
			<img className="product-image" src={img3} alt="Paneer Chilli" />
		),
		name: 'Paneer Chilli',
		price: 400
	},
	{
		item: (
			<img className="product-image" src={img4} alt="Noodles" />
		),
		name: 'Noodles',
		price: 300
	},

	{
		item: (
			<img className="product-image" src={img5} alt="Vada Pav" />
		),
		name: 'Vada Pav',
		price: 100
	},
	{
		item: (
			<img className="product-image" src={img6} alt="Grill Paneer chilli" />
		),
		name: 'Grill Paneer chilli',
		price: 600
	},
    
];





export default class Product extends Component {
	state = {
		cart: [],
		total: 0
	}

	add = (product) => {
		this.setState(state => ({
			cart: [...state.cart, product.name],
			total: state.total + product.price
		}));
	}

	remove = (product) => {
		this.setState(state => {
			const cart = [...state.cart];
			const index = cart.indexOf(product.name);
			if (index >= 0) {
				cart.splice(index, 1);
				return {
					cart,
					total: state.total - product.price
				};
			}
			return state;
		});
	}

	currencyOptions = {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}

	getTotal = () => {
		return this.state.total.toLocaleString(undefined, this.currencyOptions);
	}

	render() {
		return (
			<div className="wrapper">

				<div className="main_div">
					<div className="cart-info">Shopping cart: {this.state.cart.length} items</div>
					<div className="total">Total: {this.getTotal()}</div>
				</div>

				<div className="product-grid">
					{products.map(product => (
						<div className="product-card" key={product.name}>
							<span role="img" aria-label={product.name}>{product.item}</span>
							<div className="product-info">
								<div className="product-name">{product.name}</div>
								<div className="product-price">₹{product.price}</div>
							</div>
							<div className="product-actions">
								<button className="btn add" onClick={() => this.add(product)}>Add</button>
								<button className="btn remove" onClick={() => this.remove(product)}>Remove</button>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}

	
}
