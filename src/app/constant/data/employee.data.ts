//#region IMPORT

import { EmployeeModel } from '../../models/employee.model';

//#endregion


//#region DATA

export const DATA_EMPLOYEE_GROUPS: string[] =
[
	'Engineering',
	'Human Resources',
	'Finance',
	'Marketing',
	'Operations',
	'Sales',
	'Customer Support',
	'Product',
	'Legal',
	'Business Development'
];

const ARRAY_EMPLOYEE_NAMES: string[] =
[
	'Aditya Pratama',
	'Waginem',
	'Emily Johnson',
	'Rizky Ramadhan',
	'Bambang Supriyanto',
	'Charlotte Williams',
	'Annisa Putri',
	'Paijo Suparman',
	'William Anderson',
	'Fajar Nugroho',
	'Jessica Amelia',
	'Poniman',
	'Muhammad Rizal',
	'Devi Anggraini',
	'Daniel Wilson',
	'Andi Saputra',
	'Sri Wahyuni',
	'Nurul Hidayah',
	'Budi Santoso',
	'Olivia Taylor',
	'Citra Lestari',
	'Kevin Wijaya',
	'Sukinem',
	'Siti Aisyah',
	'Rangga Firmansyah',
	'Intan Permatasari',
	'Michael Anderson',
	'Dimas Setiawan',
	'Rina Oktaviani',
	'Marjuki',
	'Farhan Akbar',
	'Melati Kusuma',
	'Agus Kurniawan',
	'Bella Safitri',
	'Alexander Morgan',
	'Yoga Pratama',
	'Vina Amelia',
	'Ilham Maulana',
	'Shinta Dewi',
	'Benjamin Davis',
	'Arief Wibowo',
	'Nadia Rahmawati',
	'Bayu Pamungkas',
	'Anisa Fitri',
	'Sophia Brown',
	'Rendra Saputra',
	'Tiara Maharani',
	'Galih Prakoso',
	'Febriani Putri',
	'Jonathan Sebastian',
	'Desi Puspitasari',
	'Rizal Firmansyah',
	'Grace Natalia',
	'Vicky Hermawan',
	'Clara Angelina',
	'Bagas Aditya',
	'Yuni Kartika',
	'Samuel Christian',
	'Fitria Handayani',
	'Wartini',
	'Michael Scott',
	'Olivia Grace',
	'Ahmad Fauzan',
	'Vania Larasati',
	'Rizky Maulana',
	'Kartika Sari',
	'James Miller',
	'Rama Wijaya',
	'Nur Aulia',
	'Gilang Ramadhan',
	'Anindya Putri',
	'Yusuf Firmansyah',
	'Dinda Permata',
	'Christopher Lee',
	'Robby Kurniawan',
	'Fani Amelia',
	'Wahyu Hidayat',
	'Kezia Natalia',
	'Rian Saputra',
	'Puspita Sari',
	'Andika Pratama',
	'Maudy Safitri',
	'Robert Wilson',
	'Rizwan Hakim',
	'Elisa Maharani',
	'Adrian Wijaya',
	'Juminten',
	'Fikri Ramadhan',
	'Stefanie Putri',
	'Rangga Wijaya',
	'Anjani Lestari',
	'Matthew Clark',
	'Rizki Kurniawan',
	'Melinda Sari',
	'Fauzi Akbar',
	'Clarissa Dewi',
	'Andre Setiawan',
	'Rahma Fitri',
	'Irwan Saputra',
	'Vera Anggraini'
];

export const EMPLOYEE_DATA: EmployeeModel[] = [];

for (let index = 0; index < ARRAY_EMPLOYEE_NAMES.length; index++)
{
	const employee = new EmployeeModel();
	const fullName = ARRAY_EMPLOYEE_NAMES[index].split(' ');

	employee.id = index + 1;
	employee.firstName = fullName[0];
	employee.lastName = fullName.slice(1).join(' ');
	employee.username = ARRAY_EMPLOYEE_NAMES[index].toLowerCase().replace(/\s+/g, '.');
	employee.email = `${employee.username}@mandiri.co.id`;
	employee.birthDate = new Date(1990 + (index % 10), index % 12, (index % 28) + 1);
	employee.basicSalary = 8000000 + (index * 100000);
	employee.status = index % 2 === 0 ? 'Active' : 'Inactive';
	employee.group = DATA_EMPLOYEE_GROUPS[index % DATA_EMPLOYEE_GROUPS.length];
	employee.description = new Date(2020 + (index % 5), index % 12, (index % 28) + 1, 9, 0);

	EMPLOYEE_DATA.push(employee);
}

//#endregion