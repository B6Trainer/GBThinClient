import React, {  createContext, useContext,useEffect, useState } from 'react';
import {useDispatch,useSelector} from 'react-redux';
import { userActions } from '../../features/slices/userslice';
import { configureChains, createConfig} from "@wagmi/core";
import { bsc,bscTestnet,fantom,fantomTestnet,} from "@wagmi/core/chains";
import { EthereumClient, w3mConnectors,w3mProvider,} from "@web3modal/ethereum";
import { Web3Modal } from "@web3modal/html";

import { readContracts,watchAccount,watchNetwork,getNetwork,switchNetwork,watchWalletClient } from '@wagmi/core';
import Web3Config from './web3config';


  const compName='Web3Provider';

  // Create a context
  const Web3Context = createContext();
  
  // 1. Define constants
  const projectId = "24448e62f885c4bf3ad00a159240d5b1";
  if (!projectId) {
    throw new Error("You need to provide VITE_PROJECT_ID env variable");
  }
  const chains = [bsc,bscTestnet,fantom,fantomTestnet];
  //console.log(compName+": BSC Testnet id ",bscTestnet.id);

  // 2. Configure wagmi client
  const { publicClient, webSocketPublicClient} = configureChains(chains,[w3mProvider({ projectId })],{ stallTimeout: 10000 });  
  const wagmiConfig = createConfig({
                                    autoConnect: true,
                                    connectors: w3mConnectors({ chains, projectId }),
                                    publicClient,
                                    webSocketPublicClient,                                    
                                  }); 



  // 3. Create ethereum and modal clients
  const ethereumClient = new EthereumClient(wagmiConfig, chains);

  const web3Modal = new Web3Modal(
                                    {
                                      projectId,
                                    },
                                    ethereumClient
                                  );

  console.log(compName+": Ethereum Wallet Client",ethereumClient.getNetwork())
 




const Web3Provider = ({ children }) => {
  
  const dispatch = useDispatch();
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);  
  const [accountEvent, setAccountEvent] = useState();
  const [chainEvent, setChainEvent] = useState();
  const {getValidChain} = Web3Config();
  const [isSwitchingChain, setIsSwitchingChain] = useState(false);

  useEffect(() => {
    //Callback for Wallet address changes
    const unsubscribeAccount = watchAccount((account) => {
      console.log(compName + ": Wallet Account event received. Initiating web3 refresh", account);
      accountChangeEvent(account);
    });

    //Callback for Chain/Network changes
    const unsubscribeNetwork = watchNetwork((network) => {
      console.log(compName + ": Chain Network event received. Initiating web3 refresh", network);
      chainChangeEvent(network);
    });

    // Cleanup listeners on unmount
    return () => {
      unsubscribeAccount();
      unsubscribeNetwork();
    };
  }, []); // Empty dependency array to ensure this runs only once



  const switchToPreferredNetwork = async (preferredChainId) => {

    if (isSwitchingChain) {
      console.warn(compName + ": Already switching chain, please wait.");
      return;
    }
    
    setIsSwitchingChain(true);
    try {
      const result = await switchNetwork({ chainId: preferredChainId });
      console.log(compName + ": Switched to preferred network: ", result,preferredChainId);
    } catch (error) {
      console.error(compName + ": Failed to switch network", error,preferredChainId);
    }finally {
      setIsSwitchingChain(false);
    }
  };


  //Callback for Chain/Network changes
  const accountChangeEvent = async (newEvent,userWallet) => {
    console.log(compName+":  Account Change event received - New Event, Previous Event: ",newEvent,accountEvent);
    //console.log(compName+":  Account Change event Previous event: ",accountEvent);  

    setAccountEvent(prevEvent => {
      // Update the state only if there's no previous event or the address has changed
      if (!prevEvent || prevEvent.address !== newEvent.address) {
        console.log(compName+":  Account Change event Address Changed from: ",prevEvent?.address,newEvent?.address); 
        return newEvent;
      }else{
        console.log(compName+":  Account Change event Same Address received from: ",prevEvent?.address,newEvent?.address); 
      }
      return prevEvent; // If the address hasn't changed, keep the previous event
    });

  }


  const chainChangeEvent = async (newEvent,userWallet) => {
      console.log(compName+":  Chain Change event received - New Event, Previous Event: ",newEvent,chainEvent);


      let validChain = getValidChain();

      setChainEvent(prevEvent => {
        if (!prevEvent || prevEvent?.chain?.id !== newEvent?.chain?.id) {
          console.warn(compName+`: Chain Change event Chain Changed from: ${prevEvent?.chain?.id} from: ${newEvent?.chain?.id} 
                                  - Valid Chain id (${validChain})`); 
          //console.log(compName + ": Chain Change event Chain Changed from: ", prevEvent?.chain?.id, newEvent.chain.id);
          return newEvent;
        } else {
          console.warn(compName+`: Chain Change event Chain Changed from: ${prevEvent?.chain?.id} from: ${newEvent?.chain?.id} 
            - Valid Chain id (${validChain})`); 
        }
        return prevEvent;
      });
  

  }

   
  const fetchWeb3Data = async () => {

    //var web3Info={}
    var web3Info=walletInfo;
    console.log(compName+": Refreshing Wallet connection data, existing connection: ",web3Info);  
  
    var wconnected = ethereumClient.getAccount().isConnected;
    
    
    var web3Connection={};    
    var walletAddress;
    var isValidChain=false;
    var chainId;
    var chainName;
  
    if (wconnected) {
  
      //Validating Wallet Address
      walletAddress=ethereumClient.getAccount().address;
      //console.log(compName+`: Wallet Address changing from: ${web3Info?.walletAddress} to new address: ${walletAddress}`);
  
  
  
      //Validating Chain
      const { chain } =  getNetwork();   
  
      if(chain !=undefined){            
        if(web3Info?.chainId != chain.id){
            console.log(compName+`: Network change from : ${web3Info?.chainName} (${web3Info?.chainName}) to Chain: ${chain.name} (${chain.id})`);
        }
  

        if(chain.id != null && chain.id == getValidChain()){              
          isValidChain=true;
        }else{
          console.warn(compName+`: Conencted to invalid Chain: : ${chain.name} (${chain.id})`);
          isValidChain=false;
         
        }
  
        chainId=chain.id;
        chainName=chain.name;
  
      }else{
        
        console.warn(compName+`: Invalid Chain, Chain detail is null: `);     
        isValidChain=false;
      }
     
     

    }else{
      console.warn(compName+": Wallet is not connected");        
    }
    
    web3Connection.walletAddress=walletAddress;
    web3Connection.validChain=isValidChain;
    web3Connection.chainId=chainId;
    web3Connection.chainName=chainName;
    web3Connection.walletConnected=wconnected;
    web3Connection.validChainId=getValidChain();      
    
  
    console.log(compName+`: Wallect Connection details: `,web3Connection);

    dispatch(userActions.userWalletUpdate(web3Connection));

  
  }

  const validateChain = async () => {
    let validChainValue=getValidChain();
    if(validChainValue){
      console.warn(compName+`: Conencted to invalid Chain: : ${chainEvent?.chain?.name} (${chainEvent?.chain?.id}) - Reconnecting to valid Chain id (${validChainValue})`); 
      switchToPreferredNetwork(validChainValue);          
    }
  }


  const addTokenToMetaMask = async (tokenAddress) => {
    //tokenAddress = '0x96D6204FA73fd3f135DFDe12c5d32F83257dD074'; // The address of the token contract
    const tokenSymbol = 'IMUSD'; // A ticker symbol or shorthand, up to 5 characters
    const tokenDecimals = 18; // The number of decimals the token uses
    const tokenImage = `${window.location.origin}/logo/imusd.png`; // A string url of the token logo

    try {
        // Was the token added?
        const wasAdded = await window.ethereum.request({
            method: 'wallet_watchAsset',
            params: {
                type: 'ERC20', // Initially only supports ERC20
                options: {
                    address: tokenAddress, // The address that the token is at.
                    symbol: tokenSymbol, // A ticker symbol or shorthand, up to 5 characters.
                    decimals: tokenDecimals, // The number of decimals the token uses.
                    image: tokenImage, // A string url of the token logo.
                },
            },
        });

        if (wasAdded) {
            console.log(`${compName}: Token was added! ${tokenAddress}`);
        } else {            
            console.log(`${compName}: addition was rejected! ${tokenAddress}`);
        }
    } catch (error) {
        console.log(`${compName}: There was an error adding the token! ${tokenAddress}`, error);
    }
  };



  useEffect(() => {
    // Process the old event only if it exists
    if (accountEvent) {
      console.log(compName+": useEffect[accountEvent] Processing event:", accountEvent);
      fetchWeb3Data();
    }
  }, [accountEvent]); // Run this useEffect when oldEvent changes

  useEffect(() => {
    // Process the old event only if it exists
    if (chainEvent) {
      console.log(compName+": useEffect[chainEvent] Processing event:", chainEvent);
      fetchWeb3Data();
      validateChain();
    }
  }, [chainEvent]); // Run this useEffect when oldEvent changes


  return (
 
    <>
      <Web3Context.Provider value={{ fetchWeb3Data ,validateChain ,addTokenToMetaMask}}>
      {children}
      </Web3Context.Provider>
    </>

  )

}


export { Web3Context, Web3Provider };



