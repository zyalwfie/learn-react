import { Plus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from '../components/ui/item';
import { ScrollArea } from '../components/ui/scroll-area';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '../components/ui/dialog';
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldSet,
} from '../components/ui/field';
import { Input } from '../components/ui/input';
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '../components/ui/select';
import { useState } from 'react';

export type PeopleType = {
	id: string;
	initialLetter?: string;
	name: string;
	avatar: string;
	balance?: number;
};

export type PeopleList = {
	peoples: PeopleType[];
	onAddPeople: (people: PeopleType) => void;
};

type ErrorFieldType = {
	message?: string;
};

type PeopleErrors = {
	name?: ErrorFieldType;
};

function PeopleList({ peoples, onAddPeople }: PeopleList) {
	const wait = () => new Promise((resolve) => setTimeout(resolve, 100));

	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');
	const [errors, setErrors] = useState<PeopleErrors>({});

	const avatar = 'https://i.pravatar.cc/50?u=';

	function validate(): PeopleErrors {
		const newErrors: PeopleErrors = {};

		if (!name.trim()) {
			newErrors.name = {
				message: 'Name is required',
			};
		} else if (name.trim().length < 3) {
			newErrors.name = {
				message: 'Name must be at least 3 characters',
			};
		}

		return newErrors;
	}

	function formatRupiah(value: number): string {
		const parts = new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0,
		}).formatToParts(value);

		return parts
			.filter((part) => part.type !== 'literal')
			.map((part) => part.value)
			.join('');
	}

	function splitFullName(fullName: string) {
		const trimmed = fullName.trim().replace(/\s+/g, ' ');
		const parts = trimmed.split(' ');

		const firstName = parts[0] || '';
		const lastName = parts.length > 1 ? parts.slice(1).join(' ') : '';

		return {
			firstName,
			lastName,
		};
	}

	function generateRandomId(length = 8) {
		const chars =
			'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		let result = '';

		for (let i = 0; i < length; i++) {
			const randomIndex = Math.floor(Math.random() * chars.length);
			result += chars[randomIndex];
		}

		return result;
	}

	function getInitials(firstName: string, lastName?: string) {
		const firstInitial = firstName.trim().charAt(0).toUpperCase();

		if (!lastName || !lastName.trim()) {
			return firstInitial;
		}

		const lastParts = lastName.trim().split(/\s+/);
		const lastInitial = lastParts[lastParts.length - 1]
			.charAt(0)
			.toUpperCase();

		return firstInitial + lastInitial;
	}

	function getInitialsFromFullName(fullName: string) {
		const { firstName, lastName } = splitFullName(fullName);
		return getInitials(firstName, lastName);
	}

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const validationErrors = validate();
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		wait().then(() => setOpen(false));

		const id = generateRandomId();

		const people: PeopleType = {
			id,
			initialLetter: getInitialsFromFullName(name),
			name: name,
			avatar: `${avatar}${id}`,
			balance: 0,
		};

		onAddPeople(people);

		setName('');
	}

	return (
		<>
			<ScrollArea className='h-84 p-4 border rounded-md'>
				<div className='flex flex-col space-y-4'>
					{peoples.map((people) => {
						const balance = people.balance ?? 0;
						const splitName = splitFullName(people.name);
						return (
							<Item variant='outline' key={people.id}>
								<ItemMedia>
									<Avatar className='size-10'>
										<AvatarImage src={people.avatar} />
										<AvatarFallback>
											{people.initialLetter}
										</AvatarFallback>
									</Avatar>
								</ItemMedia>
								<ItemContent>
									<ItemTitle>{people.name}</ItemTitle>
									{balance < 0 && (
										<ItemDescription className='text-red-500'>
											You owe{' '}
											<span className='font-bold'>
												{formatRupiah(
													Math.abs(balance),
												)}
											</span>{' '}
											to {people.name}.
										</ItemDescription>
									)}
									{balance > 0 && (
										<ItemDescription className='text-green-500'>
											{people.name} owe{' '}
											<span className='font-bold'>
												{formatRupiah(
													Math.abs(balance),
												)}
											</span>{' '}
											to you.
										</ItemDescription>
									)}
									{balance === 0 && (
										<ItemDescription className='text-zinc-500'>
											{people.name} and you have no debt.
										</ItemDescription>
									)}
								</ItemContent>
								<ItemActions>
									<Dialog>
										<DialogTrigger asChild>
											<Button
												size='icon-sm'
												variant='outline'
												className='rounded-full'
												aria-label='Invite'
											>
												<Plus />
											</Button>
										</DialogTrigger>
										<DialogContent className='sm:max-w-md'>
											<DialogHeader>
												<DialogTitle>
													Chipping in with{' '}
													{people.name}
												</DialogTitle>
												<DialogDescription>
													Bill with your friend on
													people list.
												</DialogDescription>
											</DialogHeader>
											<FieldSet className='w-full'>
												<FieldGroup className='gap-4'>
													<Field className='gap-2'>
														<FieldLabel htmlFor='total-bill'>
															Total bill
														</FieldLabel>
														<Input
															id='total-bill'
															type='number'
															placeholder='How much amount of total bill'
														/>
													</Field>
													<Field className='gap-2'>
														<FieldLabel htmlFor='my-bill'>
															Your bill
														</FieldLabel>
														<Input
															id='my-bill'
															type='number'
															placeholder='How much your payment'
														/>
													</Field>
													<Field className='gap-2'>
														<FieldLabel htmlFor='partner-bill'>
															{people.name} bill
														</FieldLabel>
														<Input
															id='partner-bill'
															type='number'
															placeholder='How much partner payment'
														/>
													</Field>
													<Field className='gap-2'>
														<FieldLabel>
															Select people
														</FieldLabel>
														<Select>
															<SelectTrigger className='w-full'>
																<SelectValue placeholder='Select a people' />
															</SelectTrigger>
															<SelectContent>
																<SelectGroup>
																	<SelectLabel>
																		Select
																		people
																	</SelectLabel>
																	<SelectItem value='me'>
																		Me
																	</SelectItem>
																	<SelectItem
																		value={
																			splitName.firstName
																		}
																	>
																		{
																			people.name
																		}
																	</SelectItem>
																</SelectGroup>
															</SelectContent>
														</Select>
													</Field>
												</FieldGroup>
											</FieldSet>
											<DialogFooter className='sm:justify-start'>
												<DialogClose asChild>
													<Button type='button'>
														Close
													</Button>
												</DialogClose>
											</DialogFooter>
										</DialogContent>
									</Dialog>
								</ItemActions>
							</Item>
						);
					})}
				</div>
			</ScrollArea>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant='outline'>Add people</Button>
				</DialogTrigger>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle>Add more people</DialogTitle>
						<DialogDescription>
							Anyone in this list be able for split bill.
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleSubmit}>
						<FieldSet className='w-full'>
							<FieldGroup className='gap-4'>
								<Field className='gap-2'>
									<FieldLabel htmlFor='name'>Name</FieldLabel>
									<Input
										id='name'
										type='text'
										placeholder='People name'
										value={name}
										onChange={(e) => {
											setName(e.target.value);
											if (errors.name) {
												setErrors((prev) => ({
													...prev,
													name: undefined,
												}));
											}
										}}
										aria-invalid={!!errors.name}
									/>
									{errors.name && (
										<FieldError errors={[errors.name]} />
									)}
								</Field>
								<Field className='gap-2'>
									<FieldLabel htmlFor='avatar'>
										People avatar
									</FieldLabel>
									<Input
										id='avatar'
										type='text'
										placeholder='Paste avatar link here'
										value={avatar}
										readOnly
									/>
								</Field>
							</FieldGroup>
						</FieldSet>
						<DialogFooter className='sm:justify-start mt-6'>
							<DialogClose asChild>
								<Button type='button' variant={'outline'}>
									Close
								</Button>
							</DialogClose>
							<Button type='submit'>Add people</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</>
	);
}

export default PeopleList;
