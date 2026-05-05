import {
  Injectable,
  OnModuleInit,
  OnApplicationShutdown,
} from '@nestjs/common';

@Injectable()
export class DatabaseService implements OnModuleInit, OnApplicationShutdown {
  private isConnected = false;
  //lifecycle method
  onModuleInit() {
    //jaise hi ye service load hoga ye load ho jayega
    this.isConnected = true;
    console.log('Connected to database');
  }
  //lifecycle method
  onApplicationShutdown(signal?: string) {
    //jaise hi ye service unload hoga ye unload ho jayega
    this.isConnected = false;
    console.log(`Disconnected from database signal: ${signal}`);
  }

  //this is not a lifecycle method it is normal method
  //which will provide value to controller
  //lifecycle method will always start with on
  getStatus() {
    return this.isConnected ? 'Connected' : 'Disconnected';
  }
}
