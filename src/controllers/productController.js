const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { sendSuccess, sendError } = require("../helpes/response");

exports.getAllProducts = async (req, res) => {
    try {
        const { search } = req.query;

        const products = await prisma.product.findMany({
            where: search
                ? {
                    name: {
                        contains: search,
                    },
                }
                : {},
            orderBy: { name: "asc" },
        });

        return sendSuccess(res, products);
    } catch (error) {
        return sendError(res, error.message);
    }
};

exports.getProductById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return sendError(res, "ID tidak valid", 400);

        const product = await prisma.product.findUnique({ where: { id } });
        if (!product) return sendError(res, "Produk tidak ditemukan", 404);

        return sendSuccess(res, product);
    } catch (error) {
        return sendError(res, error.message);
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { name, price, stock } = req.body;
        if (!name || price == null || stock == null) return sendError(res, "Semua field harus diisi", 400);

        const newProduct = await prisma.product.create({
            data: {
                name,
                price: Number(price),
                stock: Number(stock),
            },
        });

        return sendSuccess(res, newProduct, "Produk berhasil dibuat", 201);
    } catch (error) {
        return sendError(res, error.message);
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, price, stock } = req.body;
        if (isNaN(id)) return sendError(res, "ID tidak valid", 400);

        const updated = await prisma.product.update({
            where: { id },
            data: {
                name,
                price: price != null ? Number(price) : undefined,
                stock: stock != null ? Number(stock) : undefined,
            },
        });

        return sendSuccess(res, updated, "Produk berhasil diupdate");
    } catch (error) {
        return sendError(res, error.message);
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return sendError(res, "ID tidak valid", 400);

        await prisma.product.delete({ where: { id } });
        return sendSuccess(res, null, "Produk berhasil dihapus");
    } catch (error) {
        return sendError(res, error.message);
    }
};