import * as Dialog from '@radix-ui/react-dialog';
import * as Progress from '@radix-ui/react-progress';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom'

const CartDrawer = ({ open, onClose, cartItems = [], onRemove }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingGoal = 200;
  const ShipingCharge = subtotal >= shippingGoal ? 0 : 100;
  const Total = subtotal + ShipingCharge;
  const remainingForFreeShipping = shippingGoal - subtotal;
  const progress = Math.min((subtotal / shippingGoal) * 100, 100);

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Dialog.Content className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg z-50 p-6 flex flex-col justify-between transition-transform data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full">
          <div className="flex flex-col flex-grow overflow-hidden relative">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold">Shopping Cart</h4>
              <Dialog.Close asChild>
                <button className="text-gray-500 hover:text-gray-800">
                  <X />
                </button>
              </Dialog.Close>
            </div>

            {remainingForFreeShipping > 0 && (
              <div className="border-t border-gray-300 pt-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  Add <span className="font-medium">${remainingForFreeShipping.toFixed(2)}</span> more to qualify for free shipping
                </p>
                <Progress.Root className="h-2 w-full overflow-hidden rounded bg-gray-200">
                  <Progress.Indicator
                    className="h-full bg-blue-500 bg-[length:20px_20px] bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.2)_0px,rgba(255,255,255,0.2)_10px,rgba(255,255,255,0.4)_10px,rgba(255,255,255,0.4)_20px)]"
                    style={{
                      width: `${progress}%`,
                      animation: 'moveStripes 2s linear infinite',
                    }}
                  />
                </Progress.Root>
              </div>
            )}

            {cartItems.length > 0 ? (
              <>
                <div className="flex-1 overflow-y-auto pr-2 space-y-6 pb-32">
                  {cartItems.map((item) => (
                    <div key={item._id} className="flex items-start gap-4 border-t border-gray-300 pt-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover border" />
                      <div className="flex-1">
                        <h5 className="font-semibold text-sm">{item.name}</h5>
                        <p className="text-sm text-blue-600">
                          ${item.price} <span className="text-gray-500">x{item.quantity}</span>
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove?.(item._id)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-300 pt-4">
                  <div className="flex justify-between items-center text-sm mb-3">
                    <span className="text-gray-600 font-medium">Subtotal:</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm mb-3">
                    <span className="text-gray-600 font-medium">Shiping:</span>
                    <span className={ShipingCharge === 0 ? "font-semibold text-green-500 text-[1rem]" : "font-semibold"}>{ShipingCharge === 0 ? 'Free' : `$${ShipingCharge.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-t border-gray-300 pt-3 mb-3">
                    <span className="text-gray-600 font-medium">Total:</span>
                    <span className="font-semibold">${Total.toFixed(2)}</span>
                  </div>
                  <Link
                    to="/cart"  onClick={() => onClose()}
                    className="block w-full text-center bg-black text-white py-2 hover:bg-blue-500 transition"
                  >
                    View Cart
                  </Link>
                  <Link onClick={() => onClose()}
                    to="/checkout"
                    className="block w-full text-center mt-2 border border-black py-2 hover:bg-blue-500 hover:text-white hover:border-0 transition"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center text-gray-600 flex-1 flex flex-col justify-center">
                <img
                  src="/Image/asset 7.webp"
                  alt="empty-cart-img"
                  className="m-auto mb-4 w-40"
                />
                <p className="mb-4 text-[1.25rem] text-[#010F1C]">Your Cart is empty</p>
                <a
                  href="/shop"
                  className="bg-white text-black px-6 py-2 border border-gray-300 hover:bg-black hover:text-white transition w-fit mx-auto"
                >
                  Go to Shop
                </a>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
      <style>{`
        @keyframes moveStripes {
          0% { background-position: 0 0; }
          100% { background-position: 40px 0; }
        }
      `}</style>
    </Dialog.Root>
  );
};

export default CartDrawer;
