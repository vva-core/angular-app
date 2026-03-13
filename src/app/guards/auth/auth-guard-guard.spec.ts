import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { authGuard } from './auth-guard';
import { AuthService } from '../../services/auth.service';

describe('authGuard', () => {
  let getTokenMock: ReturnType<typeof vi.fn>;
  let router: Router;

  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  const mockRoute = {} as ActivatedRouteSnapshot;
  const mockState = {} as RouterStateSnapshot;

  beforeEach(() => {
    getTokenMock = vi.fn();

    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: { getToken: getTokenMock } }],
    });

    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });

  it('should allow activation and return true when a token exists', () => {
    getTokenMock.mockReturnValue('valid-token');

    const result = executeGuard(mockRoute, mockState);

    expect(result).toBe(true);
  });

  it('should redirect to /login and return a UrlTree when no token exists', () => {
    getTokenMock.mockReturnValue(null);

    const result = executeGuard(mockRoute, mockState);

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/login');
  });

  it('should call authService.getToken once', () => {
    getTokenMock.mockReturnValue('some-token');

    executeGuard(mockRoute, mockState);

    expect(getTokenMock).toHaveBeenCalledOnce();
  });
});
