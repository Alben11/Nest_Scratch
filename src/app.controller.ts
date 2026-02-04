
import { Controller, Get } from "@nestjs/common"

@Controller()
export class AppController{

    @Get()
    routeRacine(){
        //console.log('hello tout est bon');
        return 'hellowww'

    }

}
