import { AuthenticationService } from './authentication.service';
import { Body, Controller, HttpCode, HttpStatus, Post, UsePipes, ValidationPipe } from "@nestjs/common";

import  { LoginDto, SignupDto } from './dto/authentication.dto';

@UsePipes(new ValidationPipe({
    stopAtFirstError:true,
    whitelist:true,
    forbidNonWhitelisted:true,
}))
@Controller("auth")
export class AuthenticationController {
    constructor(private readonly authenticationService:AuthenticationService){}
    
    @Post("signup")
    async signup(

        @Body(
        ) body : SignupDto ,

    ){
      console.log(body);
      const user = await this.authenticationService.signup(body)
      return {message:"done",data:{user}}
    }
    @HttpCode(HttpStatus.OK) //200
    @Post("login")
    login(
        @Body(
            
        ) body :LoginDto
    ){
        return "Login Page"
    }
}

// import { CustomValidationPipe } from 'src/common/pipe';
// import { login, signup } from './authentication.validation';
// import type { Request , Response} from "express";
// import type { LoginDto, SignupDto } from './dto/authentication.dto';

// @Redirect("/auth/login")
// @Body() body :any,
// @Req() req :Request
// @Res({passthrough:true}) res :Response
// res.status(500)
// return "done"
// console.log(req);   
// console.log(body); 
// return res.status(200).json({message:"done"})


// @Body("age",new ParseIntPipe({
//     // errorHttpStatusCode:401,
//     exceptionFactory(error) {
// throw new HttpException("badRequest",405)
//     },
//     optional:true
// })) age :number,

////////////Dto validation

 // @Body(
 //     new CustomValidationPipe<SignupDto>(signup)
 // ) body : SignupDto

// @Body(
//     new CustomValidationPipe<LoginDto>(login)
// ) body :LoginDto


// skipUndefinedProperties:true,
// skipNullProperties:true
// skipMissingProperties:true,
// dismissDefaultMessages:true,
// disableErrorMessages:true


    // @Post("signup/:lol")
    // signup(
    //     @Body(
    //         new ValidationPipe({
    //             stopAtFirstError:true,
    //             whitelist:true,
    //             forbidNonWhitelisted:true,
    //         })
    //     ) body : SignupDto ,
    //     @Query(
    //         new ValidationPipe({
    //             stopAtFirstError:true,
    //             whitelist:true,
    //             forbidNonWhitelisted:true,
    //         })
    //     ) query : SignupQueryDto ,
    //     @Param(
    //         new ValidationPipe({
    //             stopAtFirstError:true,
    //             whitelist:true,
    //             forbidNonWhitelisted:true,
    //         })
    //     ) params : SignupParamsDto
    // )


//     export class SignupParamsDto {
//     @IsBoolean()
//     lol!:boolean
// }

        // @Query(
           
        // ) query : SignupQueryDto ,