import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface IJwtPayload {
  exp?: number;
  [key: string]: any;
}

export abstract class Base64Decoder {
  public abstract decode(base64: string): string;
}

@Injectable({ providedIn: 'root' })
export class BrowserBase64Decoder extends Base64Decoder {
  public override decode(base64: string): string {
    return decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  }
}

@Injectable({ providedIn: 'root' })
export class ServerBase64Decoder extends Base64Decoder {
  public override decode(base64: string): string {
    const targetGlobal = globalThis as any;
    const bufferDecoder = targetGlobal.process?.versions?.node
      ? targetGlobal.Buffer
      : null;

    if (bufferDecoder) {
      return bufferDecoder.from(base64, 'base64').toString('utf8');
    }

    return decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  }
}

@Injectable({ providedIn: 'root' })
export class JwtHelper {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly browserDecoder = inject(BrowserBase64Decoder);
  private readonly serverDecoder = inject(ServerBase64Decoder);
  
  private readonly MILLISECONDS_IN_SECOND = 1000;

  public decode<T = IJwtPayload>(token: string): T | null {
    if (!this.isValidTokenStructure(token)) {
      return null;
    }

    try {
      const payloadBase64 = token.split('.')[1];
      const normalizedBase64 = this.normalizeBase64(payloadBase64);
      const decodedString = this.getDecoder().decode(normalizedBase64);
      return JSON.parse(decodedString) as T;
    } catch {
      return null;
    }
  }

  public isExpired(token: string): boolean {
    const payload = this.decode<IJwtPayload>(token);
    if (!payload?.exp) {
      return true;
    }

    return Date.now() >= payload.exp * this.MILLISECONDS_IN_SECOND;
  }

  private isValidTokenStructure(token: string): boolean {
    if (!token || typeof token !== 'string') {
      return false;
    }
    return token.split('.').length === 3;
  }

  private normalizeBase64(base64: string): string {
    let normalized = base64.replace(/-/g, '+').replace(/_/g, '/');
    while (normalized.length % 4) {
      normalized += '=';
    }
    return normalized;
  }

  private getDecoder(): Base64Decoder {
    return isPlatformBrowser(this.platformId) 
      ? this.browserDecoder 
      : this.serverDecoder;
  }
}