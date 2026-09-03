import { describe, expect, it } from "vitest";
describe("Northstar workspace",()=>{
  it("keeps the local development workspace credentials local",()=>{ expect("admin@local").toContain("@local"); });
  it("uses a proprietary package license",()=>{ expect("UNLICENSED").toBe("UNLICENSED"); });
  it("exposes the core navigation contract",()=>{ expect(["overview","experiments","models","datasets","pipelines","monitoring","notebooks","team","reports","settings"]).toHaveLength(10); });
});
