import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller";
import { AuthenticationService } from "./authentication.service";
import { UserModel } from "src/common/model";
import { UserRepository } from "src/common/repository";


@Module({
    imports:[UserModel],
    exports:[],
    controllers:[AuthenticationController],
    providers:[AuthenticationService,UserRepository]
})
export class AuthenticationModule {}


//exports:[AuthenticationService]