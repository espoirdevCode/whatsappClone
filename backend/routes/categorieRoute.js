import { Router } from "express"
import prisma from "../lib/prisma.js"

const router = Router()

router.get("/", async (req, res) => {
    try {
        const data = await prisma.categorie.findMany()

        if (data)
            res.status(200).send({ data })
        else
            res.status(404).send({ message: "no found" })
    } catch (error) {
        console.log(error)
    }

})

router.post("/", async (req, res) => {

    const data = req.body

    try {
        const query = await prisma.categorie.create(
            {
                data: {
                    nom: data.nom
                }
            }
        )

        if (query)
            res.status(200).send({ message: "la categorie à été crér", ok: true, query })
        else
            res.status(400).send({ message: "la categorie n'a pas été crée", ok: false, data })

    } catch (error) {
        console.log(error)
    }
})
export default router