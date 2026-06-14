import { UserRepository } from './../../common/repository/user.repository';
import { ConflictException, Injectable } from "@nestjs/common";
import { SignupDto } from "./dto/authentication.dto";
import { IUser } from "src/common/interfaces";

@Injectable()
export class AuthenticationService {
    constructor(private readonly userRepository:UserRepository){}

    async signup(data:SignupDto):Promise<IUser>{
        const checkUserExist = await this.userRepository.findOne({filter:{email:data.email}})
        if(checkUserExist){
            throw new ConflictException("Email Exist")
        }
        const user = await this.userRepository.createOne({data})
        return user.toJSON()
    }
}