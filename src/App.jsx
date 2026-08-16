import { useState, useEffect } from 'react';

const API_KEY = '0ddd3f62627198e4a503a24f';

export default function App() {
	const [amount, setAmount] = useState(0);
	const [output, setOutput] = useState(0);
	const [fromCurrency, setFromCurrency] = useState('USD');
	const [toCurrency, setToCurrency] = useState('EUR');

	useEffect(() => {
		async function convertCurrency() {
			try {
				const response = await fetch(
					`https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurrency}/${toCurrency}`,
				);
				if (!response.ok) throw new Error(`Fetch error! Status: ${response.status}`);
				const data = await response.json();

				const rate = data.conversion_rate;
				const result = rate * amount;
				setOutput(result);
			} catch (error) {
				console.error(error);
				setOutput(0);
			}
		}
		convertCurrency();
	}, [amount, fromCurrency, toCurrency]);

	// Format number to local currency string
	const formattedOutput = output.toLocaleString('en-US', {
		style: 'currency',
		currency: toCurrency,
	});

	return (
		<div className='app'>
			<input
				type='text'
				placeholder='Enter amount'
				value={amount}
				onChange={(e) => setAmount(Number(e.target.value) || 0)}
			/>
			<select
				value={fromCurrency}
				onChange={(e) => setFromCurrency(e.target.value)}
			>
				<option value='USD'>USD</option>
				<option value='EUR'>EUR</option>
				<option value='CAD'>CAD</option>
				<option value='INR'>INR</option>
			</select>
			<select
				value={toCurrency}
				onChange={(e) => setToCurrency(e.target.value)}
			>
				<option value='USD'>USD</option>
				<option value='EUR'>EUR</option>
				<option value='CAD'>CAD</option>
				<option value='INR'>INR</option>
			</select>
			<p>{formattedOutput}</p>
		</div>
	);
}
