import { Module } from '@nestjs/common';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { databaseConfig } from './config/database.config';

@Module({
  imports: [
  
    ConfigModule.forRoot({
       isGlobal: true
    }),

    MongooseModule.forRootAsync({
       imports: [ConfigModule],
       inject: [ConfigService],
       useFactory: databaseConfig,
    }),
    
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
