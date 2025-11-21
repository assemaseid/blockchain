pragma solidity ^0.8.17;

contract Note{
    string note;


    function setNote(string memory _note) public {
        note = _note;
    }

    function getNote() public view returns(string memory){
        return note;
    }

}
