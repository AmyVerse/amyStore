declare module "@cashfreepayments/cashfree-js" {
  export interface CashfreeInstance {
    checkout(options: any): Promise<any>;
  }

  interface LoadConfig {
    mode: "sandbox" | "production";
  }

  export function load(config: LoadConfig): Promise<CashfreeInstance>;
}
