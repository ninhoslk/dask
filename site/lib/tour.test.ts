import { describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))
const { ipInterno, permiteIncorporar } = await import("@/lib/tour")

describe("ipInterno (proteção contra SSRF)", () => {
  it("reconhece a rede interna, a própria máquina e os metadados da nuvem", () => {
    for (const ip of ["127.0.0.1", "10.0.0.5", "172.16.3.1", "192.168.1.10", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fd00::1", "::ffff:10.0.0.1"])
      expect(ipInterno(ip), ip).toBe(true)
  })

  it("deixa passar endereços públicos", () => {
    for (const ip of ["8.8.8.8", "104.16.0.1", "172.32.0.1", "2606:4700::1111"]) expect(ipInterno(ip), ip).toBe(false)
  })
})

describe("permiteIncorporar recusa sem nem consultar", () => {
  it("endereço que não é https, IP escrito direto, porta e localhost", async () => {
    for (const url of ["http://exemplo.com", "https://127.0.0.1/", "https://[::1]/", "https://exemplo.com:8443/", "https://localhost/", "lixo"])
      expect(await permiteIncorporar(url), url).toBe(false)
  })
})
