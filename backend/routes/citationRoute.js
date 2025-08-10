import { Router } from "express"
import prisma from "../lib/prisma.js"
import multer from "multer"
import path from "path";

const router = Router()

router.get("/", async (req, res) => {
    try {
        const data = await prisma.citation.findMany({
            include:{
                categorie :true
            }
        })

        if (data)
            res.status(200).send(data)
        else
            res.status(404).send({ message: "no found" })
    } catch (error) {
        console.log(error)
    }

})


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/uploads/");
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext);
        const uniqueName = `${baseName}-${Date.now()}${ext}`;
        cb(null, uniqueName);
    },
});

const upload = multer({ storage });
router.post("/", upload.single("file"), async (req, res) => {

    const data = req.body
    const file = req.file

    console.log(data)

    try {
        const query = await prisma.citation.create(
            {
                data: {
                    contenu: data.content,
                    style: JSON.parse(data.style),
                    auteur_id: data.auteur_id,
                    id_categorie: parseInt(data.id_categorie),
                    img: file?.filename || null
                }
            }
        )

        if (query)
            res.status(200).send({ message: "la citation à été créer", ok: true, query })
        else
            res.status(400).send({ message: "la citation n'a pas été crée", ok: false, data })

    } catch (error) {
        console.log(error)
    }
})
export default router