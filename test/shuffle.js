import { expect } from "chai";
import { shuffle } from "../src/shuffle.js";

describe("Shuffle Function", () => {
  it("should rearrange the indexes of an array", () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffle([...original]);

   
    expect(shuffled).to.have.lengthOf(original.length);

 
    expect(shuffled.sort()).to.eql(original.sort());

  
  });
});
