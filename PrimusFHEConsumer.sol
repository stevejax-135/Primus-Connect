// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PrimusFHEConsumer {
    mapping(address => bytes) private encryptedUserStates;

    event StateBridged(address indexed user, bytes32 stateHash);

    function submitEncryptedState(bytes calldata zkProof, bytes calldata fheEncryptedData) external {
        require(zkProof.length > 0, "Invalid zkTLS proof");
        encryptedUserStates[msg.sender] = fheEncryptedData;
        emit StateBridged(msg.sender, keccak256(fheEncryptedData));
    }
}
