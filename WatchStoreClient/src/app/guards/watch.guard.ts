import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { WatchService } from '../services/watch.service';
import { catchError, map, of, Observable } from 'rxjs';
import { PATHS } from '../shared/constants/paths.constant';

export const watchGuard: CanActivateFn = (
  route, 
  state
): Observable<boolean | UrlTree> | boolean | UrlTree => {
  const watchService = inject(WatchService);
  const router = inject(Router);
  
  const notFoundUrlTree = router.parseUrl(PATHS?.notFound ? `/${PATHS.notFound}` : '/not-found');

  const idParam = route.paramMap.get('id');
  const id = Number(idParam);

  if (!idParam || isNaN(id)) {
    return notFoundUrlTree;
  }

  return watchService.getWatchById(id).pipe(
    map(watch => watch ? true : notFoundUrlTree),
    catchError(() => of(notFoundUrlTree))
  );
};