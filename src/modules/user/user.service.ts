import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
    constructor(){}
    profile(){
        return {id:2,username:"mohamed",age:23}
    }
}
