// Primus-Connect v0.1 - Web2 to FHE Bridge Starter
import { PrimusZKTLS } from '@primuslabs/zktls-core-sdk';
import { ethers } from 'ethers';

async function bridgeWeb2ToFHE(web2ApiEndpoint) {
  console.log("1. Initializing Primus zkTLS Session...");
  
  const zkProof = await PrimusZKTLS.generateProof({
    url: web2ApiEndpoint,
    method: 'GET',
    assertField: 'verified_status == true'
  });

  console.log("2. zkTLS Proof Generated:", zkProof.hash);

  const encryptedPayload = PrimusZKTLS.formatForFHE(zkProof);
  console.log("3. Payload formatted for FHE circuit ready for on-chain submission.");
  
  return encryptedPayload;
}

export { bridgeWeb2ToFHE };
