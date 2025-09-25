async function main() {
  const Counter = await ethers.getContractFactory("Counter");
  const counter = await Counter.deploy();
  await counter.waitForDeployment();

  console.log("Counter deployed at:", counter.target); // Hardhat v3+ uses .target instead of .address
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
