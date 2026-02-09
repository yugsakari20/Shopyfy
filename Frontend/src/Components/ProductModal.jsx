import { useEffect, useRef, useState } from "react";
import { Star, Minus, Plus, Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AddToCart from "./Cart/AddToCart";

const QuantitySection = (products) => {
  const [quantity, setQuantity] = useState(1);

  const navigate = useNavigate();

  const increase = () => setQuantity((prev) => prev + 1);
  const decrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddtoCart = () => {
    AddToCart(products.products, navigate);
  };

  return (
    <div className="mb-5">
      <p className="text-sm font-medium text-gray-700 mb-2">Quantity</p>

      <div className="flex items-center gap-3">
        <div className="flex items-center overflow-hidden">
          <button
            onClick={decrease}
            className="px-3 py-2 bg-gray-100 hover:bg-black hover:text-white transition"
          >
            <Minus size={16} />
          </button>

          <span className="px-4 py-[6px] text-sm font-medium bg-gray-100 text-gray-800">
            {quantity}
          </span>

          <button
            onClick={increase}
            className="px-3 py-2 bg-gray-100 hover:bg-black hover:text-white transition"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          onClick={handleAddtoCart}
          className="flex-1 border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-500 hover:text-white duration500 transition"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

const ProductDescription = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const descRef = useRef(null);

  useEffect(() => {
    const el = descRef.current;
    if (el) {
      setIsClamped(el.scrollHeight > el.clientHeight);
    }
  }, [description]);

  return (
    <div>
      <p
        ref={descRef}
        className={`text-gray-600 text-sm ${
          !isExpanded ? "line-clamp-4" : "line-clamp-10"
        }`}
      >
        {description}
      </p>

      {isClamped && (
        <span
          className="text-blue-500 text-sm cursor-pointer mt-1 inline-block"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? "See less" : "See more"}
        </span>
      )}
    </div>
  );
};

const ProductModal = ({ product, onClose }) => {
  const modalRef = useRef();
  const [selectedImage, setSelectedImage] = useState(product.image);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div
        ref={modalRef}
        className="bg-white p-6 md:p-8 rounded-md shadow-xl max-w-5xl w-full relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
        >
          &times;
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              {product.thumbnails.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`thumb-${index}`}
                  className={`w-25 h-25 object-contain border rounded-md cursor-pointer ${
                    selectedImage === img
                      ? "border-blue-500"
                      : "border-gray-300"
                  }`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>

            <div className="flex-1">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[300px] md:h-[400px] object-contain"
              />
            </div>
          </div>

          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">{product.category}</p>

            <h2 className="text-2xl font-semibold mb-1">{product.name}</h2>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm text-green-600 font-semibold">
                in-stock
              </span>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" stroke="none" />
                ))}
              </div>
              <span className="text-sm text-gray-500">(3 Reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              <span className="line-through text-gray-400">
                ${product.oldPrice}
              </span>
            </div>

            <QuantitySection products={product} />

            <div className="flex gap-4 text-sm text-gray-600">
              <div className="border-1 border-gray-300 text-gray-600 hover:text-white duration500 hover:border-0 text-sm font-semibold w-[50%] py-3 hover:bg-blue-500 mb-4 flex items-center gap-2 justify-center">
                <Heart size={20} />
                <button>Add Wishlist</button>
              </div>
              <Link to="/contact" className="w-[50%]" onClick={onClose}>
                <button className="border-1 border-gray-300 text-gray-600 hover:text-white duration500 hover:border-0 text-sm font-semibold w-full py-3  hover:bg-blue-500 mb-4">
                  Ask a question
                </button>
              </Link>
            </div>

            <ProductDescription description={product.description} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
