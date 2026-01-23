import { useState } from 'react';
import type { PeopleType } from './section/PeopleList';
import PeopleList from './section/PeopleList';

function App() {
	const initialPeople = [
		{
			id: 'a6789dfg',
			initialLetter: 'ZK',
			name: 'Zulkarnaen',
			avatar: 'https://i.pravatar.cc/50?u=a6789dfg',
			balance: 49000,
		},
		{
			id: '345luk34',
			initialLetter: 'AS',
			name: 'Auliya Safitri',
			avatar: 'https://i.pravatar.cc/50?u=345luk34',
			balance: -24000,
		},
		{
			id: 'lqk45uhv',
			initialLetter: 'LJ',
			name: 'Lingga Jati',
			avatar: 'https://i.pravatar.cc/50?u=lqk45uhv',
			balance: 12000,
		},
		{
			id: '4qkl56uh',
			initialLetter: 'MA',
			name: 'Muh Hairil Azmi',
			avatar: 'https://i.pravatar.cc/50?u=4qkl56uh',
			balance: 0,
		},
	];

	const [peoples, setPeoples] = useState<PeopleType[]>(initialPeople);

	function onAddPeople(peoples: PeopleType) {
		setPeoples((prev) => [...prev, peoples]);
	}

	function onSplitBill(amount: number, selectedPeople: PeopleType) {
		setPeoples(
			peoples.map((people) => {
				if (people.id === selectedPeople.id) {
					return {
						...people,
						balance: selectedPeople.balance
							? selectedPeople.balance + amount
							: 0,
					};
				}

				return people;
			}),
		);
	}

	return (
		<>
			<section className='flex items-center justify-center gap-8 min-h-screen'>
				<div className='flex flex-col gap-6 min-w-md'>
					<PeopleList
						peoples={peoples}
						onAddPeople={onAddPeople}
						onSplitBill={onSplitBill}
					/>
				</div>
			</section>
		</>
	);
}

export default App;
