import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
<<<<<<< HEAD
//test test cmnt 1
=======
//bonjour
>>>>>>> de22b857e9fbef67038edc882a7e3f6ecb386111
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
