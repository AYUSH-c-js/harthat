const { expect } = require("chai");

describe("Counter", function () {
  let counter;

  beforeEach(async function () {
    const Counter = await ethers.getContractFactory("Counter");
    counter = await Counter.deploy();
    await counter.waitForDeployment();
  });

  it("Initial value should be 0", async function () {
    expect(await counter.x()).to.equal(0n);
  });

  it("Increment should increase x", async function () {
    await counter.inc();
    expect(await counter.x()).to.equal(1n);
  });

  it("Increment by N should work", async function () {
    await counter.incBy(5);
    expect(await counter.x()).to.equal(5n);
  });

  it("Increment by 0 should revert", async function () {
    await expect(counter.incBy(0)).to.be.revertedWith(
      "incBy: increment should be positive"
    );
  });
});
