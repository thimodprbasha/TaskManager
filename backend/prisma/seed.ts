import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

/**
 * Seed script to populate database with initial test data
 */
async function main() {
	console.log('🌱 Seeding database...')

	// Create test user
	const hashedPassword = await bcrypt.hash('password123', 10)
	const user = await prisma.user.upsert({
		where: { email: 'test@example.com' },
		update: {},
		create: {
			email: 'test@example.com',
			passwordHash: hashedPassword,
		},
	})

	console.log('✅ Created user:', user.email)

	// Create sample notes
	const note1 = await prisma.note.create({
		data: {
			userId: user.id,
			title: 'Welcome to NoteTaker',
			content:
				'This is your first note! You can create, edit, and organize your notes here.',
			noteDate: new Date(),
			inputMethod: 'TEXT',
		},
	})

	const note2 = await prisma.note.create({
		data: {
			userId: user.id,
			title: 'Sample Note',
			content:
				'You can add multiple notes and organize them by date in the calendar view.',
			noteDate: new Date(),
			inputMethod: 'TEXT',
		},
	})

	console.log('✅ Created notes:', note1.id, note2.id)

	console.log('🎉 Seeding completed!')
}

main()
	.catch((e) => {
		console.error('❌ Seeding failed:', e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
