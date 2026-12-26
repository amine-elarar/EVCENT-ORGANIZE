import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor
} from "@nestjs/common";

import { Observable, tap } from "rxjs";

@Injectable()
export class interceptorLogging implements NestInterceptor {

    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        
    

        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();

        const method = request.method;
        const url = request.url;

        const startTime = Date.now();

        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - startTime;
                const status = response.statusCode;

                console.log(`${method} ${url} ${status} ${duration}ms`);
            })
        );
    }
}