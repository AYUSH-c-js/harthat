async function main() {
  const [deployer] = await ethers.getSigners();
  const Counter = await ethers.getContractFactory("Counter");
  const counter = await Counter.deploy();
  await counter.waitForDeployment();

  console.log("Initial x:", (await counter.x()).toString());

  // Call inc()
  await counter.inc();
  console.log("After inc(), x:", (await counter.x()).toString());

  // Call incBy()
  await counter.incBy(5);
  console.log("After incBy(5), x:", (await counter.x()).toString());

  // Listen to events
  counter.on("Increment", (by) => {
    console.log("Increment event fired:", by.toString());
  });
  
  // Trigger another inc
  await counter.inc();
}

main().catch(console.error);
