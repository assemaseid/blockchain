let provider;
let signer;
let contract;

window.onload = async () => {
    if (window.ethereum) {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();

        contract = new ethers.Contract(contractAddress, contractABI, signer);
        console.log("Contract connected:", contract);
    } else {
        alert("Установи MetaMask!");
    }
};

async function setNote() {
    const text = document.getElementById("note").value;
    const tx = await contract.setNote(text);
    await tx.wait();
    alert("Note saved!");
}

async function getNote() {
    const note = await contract.getNote();
    document.getElementById("result").textContent = note;
}
