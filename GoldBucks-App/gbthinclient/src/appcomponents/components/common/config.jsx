
export const CONFIG_ROLES = {
    ROLE_ADMIN : "ADMIN",
    ROLE_FINANCE : "FINANCE",
    ROLE_BASIC_MEMBER :"BASIC_MEMBER",
    ROLE_ALL_MEMBER :"ALL_MEMBER",
    ROLE_PROVIDER : "SS_PROVIDER",
    ROLE_SUBSCRIBER : "SS_SUBSCRIBER",
    ROLE_MATRIX : "MATRIX",
    ROLE_TRADE : "TRADE",
    ROLE_MANAGER : "MANAGER",
    ROLE_AFFILIATOR : "AFFILIATOR",
    ROLE_MFP : "MFP",
    ROLE_SFP : "SFP",
    ROLE_GUEST : "USER",
}

//DropDown Options
export   const orderType_Options = [
    { code: 'BUY', displayValue: 'Buy' },
    { code: 'SELL', displayValue: 'Sell' },
    { code: 'BUY_LIMIT', displayValue: 'Buy Limit' },
    { code: 'BUY_STOP', displayValue: 'Buy Stop' },
    { code: 'SELL_LIMIT', displayValue: 'Sell Limit' },
    { code: 'SELL_TOP', displayValue: 'Sell Stop' }
  ];

  export const ccypair_Options = [
    { code: 'EURUSD', displayValue: 'EURUSD' },
    { code: 'AUDUSD', displayValue: 'AUDUSD' },
    { code: 'NZDUSD', displayValue: 'NZDUSD' },
    { code: 'GBPUSD', displayValue: 'GBPUSD' },
    { code: 'USDJPY', displayValue: 'USDJPY' },
    { code: 'USDCAD', displayValue: 'USDCAD' }
  ];

  export const channelStatus_DDOptions = [
    { code: 'A', displayValue: 'Active' },
    { code: 'S', displayValue: 'Suspend' },
    
  ];

  export const generalStatus_DDOptions = [
    { code: 'A', displayValue: 'Active' },
    { code: 'S', displayValue: 'Suspend' },      
  ];

  export const matrixNodeStatus_DDOptions = [
    { code: 'A', displayValue: 'Active' },
    { code: 'S', displayValue: 'Suspend' },
    { code: 'P', displayValue: 'Pending' },
    { code: 'D', displayValue: 'Disabled' },       
  ];

  export const booleanStatus_DDOptions = [
    { code: 'true', displayValue: 'Yes' },
    { code: 'false', displayValue: 'No' },
    
  ];

  export const SignalStatus_DDOptions = [
    { code: 'O', displayValue: 'Open' },
    { code: 'R', displayValue: 'Reverted' },
    { code: 'T', displayValue: 'Target Hit' },
    { code: 'S', displayValue: 'Stop loss' },
    { code: 'C', displayValue: 'Cancelled' },
    
  ];

  export const MT5_LIVE='MT5-Live';
  export const MT5_Demo='MT5-Demo';
  export const MT5_Copy='MT5-Copy';

  export const tradeAccountType_DDOptions = [
    { code: MT5_LIVE, displayValue: MT5_LIVE },
    { code: MT5_Demo, displayValue: MT5_Demo },
    { code: MT5_Copy, displayValue: MT5_Copy },
    
  ];

  export const documentTypes = [
    { code: 'IDPF', displayValue: 'Id proof - Front Page' },
    { code: 'IDPB', displayValue: 'Id proof - Back Page' },
    { code: 'ADPF', displayValue: 'Address proof - Front Page' },
    { code: 'ADPB', displayValue: 'Address proof - Back Page' },    
    
  ];

  export const DocumentStatus_DDOptions = [
    { code: 'P', displayValue: 'Pending' },
    { code: 'A', displayValue: 'Approved' },
    { code: 'E', displayValue: 'Expired' },
    { code: 'R', displayValue: 'Rejected' }   
    
  ];

  export const channelType_DDOptions = [
    { code: 'FREE', displayValue: 'Free' },
    { code: 'PREMIUM', displayValue: 'Premium' }    
  ];

  export const withdrawType_DDOptions = [
    { code: 'CH', displayValue: 'Cash' },
    { code: 'BA', displayValue: 'Wire Transfer' },  
    { code: 'CP', displayValue: 'Crypto Payment' }    
  ];

  export const depositType_DDOptions = [
    { code: 'CH', displayValue: 'Cash' },
    { code: 'BA', displayValue: 'Wire Transfer' },  
    { code: 'CP', displayValue: 'Crypto Payment' }    
  ];

  export const status_DDOptions = [
    { code: 'A', displayValue: 'Active' },
    { code: 'S', displayValue: 'Suspend' }    
  ];





