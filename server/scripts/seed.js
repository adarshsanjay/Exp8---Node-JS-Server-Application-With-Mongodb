import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { connectToDatabase } from '../src/utils/db.js';
import User from '../src/models/User.js';
import Apartment from '../src/models/Apartment.js';
import Bill from '../src/models/Bill.js';
import Payment from '../src/models/Payment.js';

async function run() {
  await connectToDatabase();
  
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const residentEmail = process.env.SEED_RESIDENT_EMAIL || 'resident@example.com';

  // Create Admin User
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: process.env.SEED_ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
      phone: '+1234567890'
    });
    console.log('✓ Created admin:', adminEmail);
  } else {
    console.log('✓ Admin already exists:', adminEmail);
  }

  // Create Resident Users
  const residents = [];
  const residentData = [
    { name: 'John Doe', email: 'john@example.com', password: 'Resident@123', phone: '+1234567891' },
    { name: 'Jane Smith', email: 'jane@example.com', password: 'Resident@123', phone: '+1234567892' },
    { name: 'Bob Johnson', email: 'bob@example.com', password: 'Resident@123', phone: '+1234567893' },
    { name: 'Alice Williams', email: 'alice@example.com', password: 'Resident@123', phone: '+1234567894' }
  ];

  for (const data of residentData) {
    let resident = await User.findOne({ email: data.email });
    if (!resident) {
      resident = await User.create({
        ...data,
        role: 'resident'
      });
      console.log(`✓ Created resident: ${data.email}`);
    } else {
      console.log(`✓ Resident already exists: ${data.email}`);
    }
    residents.push(resident);
  }

  // Create default resident if not in list
  let defaultResident = await User.findOne({ email: residentEmail });
  if (!defaultResident) {
    defaultResident = await User.create({
      name: 'Default Resident',
      email: residentEmail,
      password: process.env.SEED_RESIDENT_PASSWORD || 'Resident@123',
      role: 'resident',
      phone: '+1234567895'
    });
    console.log('✓ Created default resident:', residentEmail);
    residents.push(defaultResident);
  } else {
    console.log('✓ Default resident already exists:', residentEmail);
    if (!residents.find(r => r._id.toString() === defaultResident._id.toString())) {
      residents.push(defaultResident);
    }
  }

  // Create Apartments
  const apartments = [];
  const apartmentData = [
    { apartmentNumber: '101', floor: 1, block: 'A', area: 1200, bedrooms: 2, resident: residents[0] },
    { apartmentNumber: '102', floor: 1, block: 'A', area: 1200, bedrooms: 2, resident: residents[1] },
    { apartmentNumber: '201', floor: 2, block: 'A', area: 1500, bedrooms: 3, resident: residents[2] },
    { apartmentNumber: '202', floor: 2, block: 'A', area: 1500, bedrooms: 3, resident: residents[3] },
    { apartmentNumber: '301', floor: 3, block: 'A', area: 1200, bedrooms: 2, resident: defaultResident },
    { apartmentNumber: '302', floor: 3, block: 'A', area: 1200, bedrooms: 2 },
    { apartmentNumber: '401', floor: 4, block: 'B', area: 1800, bedrooms: 4 },
    { apartmentNumber: '402', floor: 4, block: 'B', area: 1800, bedrooms: 4 }
  ];

  for (const data of apartmentData) {
    let apartment = await Apartment.findOne({ apartmentNumber: data.apartmentNumber });
    if (!apartment) {
      apartment = await Apartment.create({
        ...data,
        status: data.resident ? 'occupied' : 'vacant',
        resident: data.resident?._id || null
      });
      console.log(`✓ Created apartment: ${data.apartmentNumber}`);
    } else {
      console.log(`✓ Apartment already exists: ${data.apartmentNumber}`);
    }
    apartments.push(apartment);
  }

  // Create Bills for occupied apartments
  const currentDate = new Date();
  const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  const currentYear = currentDate.getFullYear();
  
  const occupiedApartments = apartments.filter(apt => apt.status === 'occupied' && apt.resident);
  
  for (const apartment of occupiedApartments) {
    // Create bill for current month
    const existingBill = await Bill.findOne({
      apartment: apartment._id,
      month: currentMonth,
      year: currentYear
    });

    if (!existingBill) {
      const dueDate = new Date(currentDate);
      dueDate.setDate(dueDate.getDate() + 15); // Due in 15 days

      const bill = await Bill.create({
        apartment: apartment._id,
        resident: apartment.resident,
        month: currentMonth,
        year: currentYear,
        maintenanceAmount: 5000,
        waterCharges: 500,
        electricityCharges: 800,
        parkingCharges: apartment.bedrooms > 2 ? 1000 : 500,
        otherCharges: 200,
        dueDate: dueDate,
        description: `Maintenance bill for ${currentMonth}`
      });
      console.log(`✓ Created bill for apartment ${apartment.apartmentNumber}: ${bill.billNumber}`);

      // Create a payment for some bills (simulate partial payments)
      if (Math.random() > 0.5) {
        const paymentAmount = bill.totalAmount * 0.5; // 50% payment
        await Payment.create({
          bill: bill._id,
          apartment: apartment._id,
          resident: apartment.resident,
          amount: paymentAmount,
          paymentDate: new Date(),
          paymentMethod: 'online',
          transactionId: `TXN${Date.now()}`,
          status: 'completed'
        });
        console.log(`✓ Created payment for bill ${bill.billNumber}`);
      }
    } else {
      console.log(`✓ Bill already exists for apartment ${apartment.apartmentNumber} - ${currentMonth}`);
    }

    // Create bill for previous month (some paid, some pending)
    const prevMonth = new Date(currentDate);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    const prevMonthStr = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, '0')}`;

    const prevBill = await Bill.findOne({
      apartment: apartment._id,
      month: prevMonthStr,
      year: prevMonth.getFullYear()
    });

    if (!prevBill) {
      const dueDate = new Date(prevMonth);
      dueDate.setDate(dueDate.getDate() + 15);

      const bill = await Bill.create({
        apartment: apartment._id,
        resident: apartment.resident,
        month: prevMonthStr,
        year: prevMonth.getFullYear(),
        maintenanceAmount: 5000,
        waterCharges: 500,
        electricityCharges: 800,
        parkingCharges: apartment.bedrooms > 2 ? 1000 : 500,
        otherCharges: 200,
        dueDate: dueDate,
        description: `Maintenance bill for ${prevMonthStr}`,
        status: Math.random() > 0.3 ? 'paid' : 'overdue' // 70% paid, 30% overdue
      });
      console.log(`✓ Created previous month bill for apartment ${apartment.apartmentNumber}: ${bill.billNumber}`);

      // If paid, create payment
      if (bill.status === 'paid') {
        await Payment.create({
          bill: bill._id,
          apartment: apartment._id,
          resident: apartment.resident,
          amount: bill.totalAmount,
          paymentDate: new Date(prevMonth.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days after bill date
          paymentMethod: ['online', 'bank_transfer', 'upi'][Math.floor(Math.random() * 3)],
          transactionId: `TXN${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          status: 'completed'
        });
        console.log(`✓ Created payment for previous bill ${bill.billNumber}`);
      }
    }
  }

  await mongoose.disconnect();
  console.log('\n✓ Seed complete!');
  console.log('\nSample credentials:');
  console.log('Admin:', adminEmail, '/ Admin@123');
  console.log('Resident:', residentEmail, '/ Resident@123');
  console.log('Other residents: john@example.com, jane@example.com, bob@example.com, alice@example.com / Resident@123');
}

run().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
