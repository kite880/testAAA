import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeederService implements OnModuleInit {
  private readonly logger = new Logger(SeederService.name);
  private readonly TOTAL_USERS = 2_000_000;
  private readonly BATCH_SIZE = 10_000;

  private readonly firstNames = [
    'John',
    'Jane',
    'Michael',
    'Emily',
    'David',
    'Sarah',
    'James',
    'Emma',
    'Robert',
    'Olivia',
    'William',
    'Sophia',
    'Joseph',
    'Isabella',
    'Charles',
    'Mia',
    'Thomas',
    'Charlotte',
    'Daniel',
    'Amelia',
    'Matthew',
    'Harper',
    'Anthony',
    'Evelyn',
    'Mark',
    'Abigail',
    'Donald',
    'Elizabeth',
    'Steven',
    'Sofia',
    'Paul',
    'Avery',
    'Andrew',
    'Ella',
    'Joshua',
    'Scarlett',
    'Kenneth',
    'Grace',
    'Kevin',
    'Chloe',
    'Brian',
    'Victoria',
    'George',
    'Riley',
    'Timothy',
    'Aria',
    'Ronald',
    'Lily',
    'Edward',
    'Aurora',
  ];

  private readonly lastNames = [
    'Smith',
    'Johnson',
    'Williams',
    'Brown',
    'Jones',
    'Garcia',
    'Miller',
    'Davis',
    'Rodriguez',
    'Martinez',
    'Hernandez',
    'Lopez',
    'Gonzalez',
    'Wilson',
    'Anderson',
    'Thomas',
    'Taylor',
    'Moore',
    'Jackson',
    'Martin',
    'Lee',
    'Perez',
    'Thompson',
    'White',
    'Harris',
    'Sanchez',
    'Clark',
    'Ramirez',
    'Lewis',
    'Robinson',
    'Walker',
    'Young',
    'Allen',
    'King',
    'Wright',
    'Scott',
    'Torres',
    'Nguyen',
    'Hill',
    'Flores',
    'Green',
    'Adams',
    'Nelson',
    'Baker',
    'Hall',
    'Rivera',
    'Campbell',
    'Mitchell',
    'Carter',
    'Roberts',
  ];

  private readonly emailDomains = [
    'gmail.com',
    'yahoo.com',
    'hotmail.com',
    'outlook.com',
    'mail.com',
    'protonmail.com',
    'icloud.com',
  ];

  constructor(private readonly usersService: UsersService) {}

  async onModuleInit() {
    await this.seed();
  }

  private getRandomElement<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  private generateRandomPhone(): string {
    const countryCode = '+1';
    const areaCode = Math.floor(Math.random() * 900) + 100;
    const exchange = Math.floor(Math.random() * 900) + 100;
    const subscriber = Math.floor(Math.random() * 9000) + 1000;
    return `${countryCode}${areaCode}${exchange}${subscriber}`;
  }

  private generateRandomUser(index: number) {
    const firstName = this.getRandomElement(this.firstNames);
    const lastName = this.getRandomElement(this.lastNames);
    const domain = this.getRandomElement(this.emailDomains);

    return {
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@${domain}`,
      phone: this.generateRandomPhone(),
    };
  }

  async seed() {
    const count = await this.usersService.count();

    if (count > 0) {
      this.logger.log(
        `Database already contains ${count} users. Skipping seeding.`,
      );
      return;
    }

    this.logger.log(`Starting seeding of ${this.TOTAL_USERS} users...`);
    const startTime = Date.now();

    for (let i = 0; i < this.TOTAL_USERS; i += this.BATCH_SIZE) {
      const batch = [];
      const batchEnd = Math.min(i + this.BATCH_SIZE, this.TOTAL_USERS);

      for (let j = i; j < batchEnd; j++) {
        batch.push(this.generateRandomUser(j));
      }

      await this.usersService.insertMany(batch);

      const progress = ((batchEnd / this.TOTAL_USERS) * 100).toFixed(1);
      this.logger.log(`Seeding progress: ${progress}% (${batchEnd} users)`);
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    this.logger.log(
      `Seeding completed! ${this.TOTAL_USERS} users created in ${duration}s`,
    );
  }
}
