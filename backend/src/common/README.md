# Common Decorators and Interceptors

This directory contains reusable decorators and interceptors for the NestJS backend application.

## Decorators

### CurrentUser Decorator

Extracts the current authenticated user from the request.

```typescript
import { CurrentUser } from '../common/decorators';

@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}

@Get('user-id')
getUserId(@CurrentUser('id') userId: string) {
  return { userId };
}
```

### Public Decorator

Marks routes as public (no authentication required).

```typescript
import { Public } from '../common/decorators';

@Public()
@Get('health')
getHealth() {
  return { status: 'ok' };
}
```

### ApiResponse Decorator

Provides consistent API response documentation.

```typescript
import { ApiResponseDecorator } from '../common/decorators';

@ApiResponseDecorator(UserDto, 'User retrieved successfully')
@Get('user/:id')
getUser(@Param('id') id: string) {
  return this.userService.findOne(id);
}
```

### TransformResponse Decorator

Transforms response data using class-transformer.

```typescript
import { TransformResponse, ExcludeResponse } from '../common/decorators';

class UserResponseDto {
  @TransformResponse()
  id: string;

  @TransformResponse()
  email: string;

  @TransformResponse(({ obj }) => `${obj.firstName} ${obj.lastName}`)
  fullName: string;

  @ExcludeResponse()
  password: string;
}
```

## Interceptors

### TransformInterceptor

Automatically transforms response data using class-transformer.

```typescript
import { TransformInterceptor } from '../common/interceptors';

@UseInterceptors(TransformInterceptor)
@Get('users')
getUsers() {
  return this.userService.findAll(); // Returns User entities, automatically transformed
}
```

### LoggingInterceptor

Logs HTTP requests and responses for debugging and monitoring.

```typescript
import { LoggingInterceptor } from '../common/interceptors';

@UseInterceptors(LoggingInterceptor)
@Get('data')
getData() {
  return this.service.getData();
}
```

### TimeoutInterceptor

Adds timeout to requests to prevent hanging operations.

```typescript
import { TimeoutInterceptor } from '../common/interceptors';

@UseInterceptors(new TimeoutInterceptor(5000)) // 5 second timeout
@Get('slow-operation')
getSlowOperation() {
  return this.service.slowOperation();
}
```

### CacheInterceptor

Provides simple in-memory caching for GET requests.

```typescript
import { CacheInterceptor } from '../common/interceptors';

@UseInterceptors(CacheInterceptor)
@Get('static-data')
getStaticData() {
  return this.service.getStaticData();
}
```

## Usage in Controllers

```typescript
import {
  CurrentUser,
  Public,
  ApiResponseDecorator,
} from '../common/decorators';
import {
  TransformInterceptor,
  LoggingInterceptor,
} from '../common/interceptors';

@Controller('users')
@UseInterceptors(TransformInterceptor, LoggingInterceptor)
export class UsersController {
  @Public()
  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }

  @ApiResponseDecorator(UserDto)
  @Get('profile')
  getProfile(@CurrentUser() user: User) {
    return user;
  }
}
```
