import React, { useEffect, useState } from 'react'
import {useDispatch,useSelector} from 'react-redux';
import { userActions } from '../../features/slices/userslice';
import { configureChains, createConfig} from "@wagmi/core";
import { bsc,bscTestnet,fantom,fantomTestnet,} from "@wagmi/core/chains";
import { EthereumClient, w3mConnectors,w3mProvider,} from "@web3modal/ethereum";
import { Web3Modal } from "@web3modal/html";

import { readContracts,watchAccount,watchNetwork,getNetwork,switchNetwork,watchWalletClient } from '@wagmi/core';


import Web3Config from './web3config';

  const compName='Web3Connector';
  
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
 

const Web3Connector = () => {
  
  const dispatch = useDispatch();
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);  
  const [accountEvent, setAccountEvent] = useState();
  const [chainEvent, setChainEvent] = useState();
  const {getValidChain} = Web3Config();

  //Callback for Wallet address changes
  const accountChangeEvent = async (newEvent,userWallet) => {
    console.log(compName+":  Account Change event New Event received: ",newEvent);
    console.log(compName+":  Account Change event Previous event: ",accountEvent);  

    setAccountEvent(prevEvent => {
      // Update the state only if there's no previous event or the address has changed
      if (!prevEvent || prevEvent.address !== newEvent.address) {
        console.log(compName+":  Account Change event Address Changed from: ",prevEvent,newEvent); 
        return newEvent;
      }else{
        console.log(compName+":  Account Change event Same Address received from: ",prevEvent,newEvent); 
      }
      return prevEvent; // If the address hasn't changed, keep the previous event
    });

  }

  var tempEvent;
  //Callback for Chain/Network changes
  const chainChangeEvent = async (newEvent,userWallet) => {
    console.log(compName+":  Chain Change event received: ",newEvent);
    console.log(compName+":  Chain Previous event: ",chainEvent);  

    if(tempEvent){

      if(tempEvent?.chain.id == newEvent?.chain?.id){
        console.warn(compName+":  Chain Change event already in process: ",newEvent);
        return;
      }

    }else{
      tempEvent=newEvent;
    }

    if(!chainEvent || chainEvent === null){      
      setChainEvent(undefined);
      setChainEvent(newEvent);
    }else if(chainEvent.chain.id !== newEvent?.chain?.id){
      setChainEvent(undefined);
      setChainEvent(newEvent);
    }

  }

  useEffect(() => {
    // Process the old event only if it exists
    if (accountEvent) {
      console.log(compName+": useEffect[accountEvent] Processing event:", accountEvent);
      fetchWeb3Data(undefined);
    }
  }, [accountEvent]); // Run this useEffect when oldEvent changes

  useEffect(() => {
    // Process the old event only if it exists
    if (chainEvent) {
      console.log(compName+": useEffect[chainEvent] Processing event:", chainEvent);
      fetchWeb3Data(undefined);
    }
  }, [chainEvent]); // Run this useEffect when oldEvent changes
  
   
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
      console.log(compName+`: Wallet Address changing from: ${web3Info?.walletAddress} to new address: ${walletAddress}`);
  
  
  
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

  return {
    fetchWeb3Data,accountChangeEvent,chainChangeEvent
  }

}

export default Web3Connector;



