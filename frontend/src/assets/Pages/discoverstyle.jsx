import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import Button from "../../Components/Button";


function Discoverstyle() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const navigate = useNavigate();

  const openAuthModal = () => {
    setIsAuthModalOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <>
      <div data-theme="mytheme">
        {/* Testimonials Section */}
        <section 
          className="py-12 md:py-16 bg-[#faf5fa]" 
          aria-label="Customer Testimonials"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center mb-10 md:mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 mb-3">
                What Our Users Say
              </h2>
              <p className="text-lg text-(--color-brown-light)">
                Join thousands who've discovered their perfect style  
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="card bg-[#FBFAF9] border border-gray-100 shadow-sm 
                           transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="card-body p-6 md:p-8">
                  <div className="rating rating-sm mb-4">
                    {[...Array(5)].map((_, i) => (
                      <input key={i} type="radio" className="mask mask-star bg-gray-800" checked readOnly />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 leading-relaxed mb-6">
                    "Personae completely changed how I shop. I finally understand
                    why certain colors never worked for me. My wardrobe feels more
                    intentional now."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2" alt="Ayesha Khan" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Ayesha Khan</p>
                      <p className="text-sm text-gray-600">Fashion Enthusiast</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-[#FBFAF9] border border-gray-100 shadow-sm 
                           transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="card-body p-6 md:p-8">
                  <div className="rating rating-sm mb-4">
                    {[...Array(5)].map((_, i) => (
                      <input key={i} type="radio" className="mask mask-star bg-gray-800" checked readOnly />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 leading-relaxed mb-6">
                    "The body-type analysis was eye-opening. I'd been dressing for
                    the wrong shape for years. Now I feel confident in every outfit."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c" alt="Neha Patel" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Neha Patel</p>
                      <p className="text-sm text-gray-600">Working Professional</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-[#FBFAF9] border border-gray-100 shadow-sm 
                           transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="card-body p-6 md:p-8">
                  <div className="rating rating-sm mb-4">
                    {[...Array(5)].map((_, i) => (
                      <input key={i} type="radio" className="mask mask-star bg-gray-800" checked readOnly />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 leading-relaxed mb-6">
                    "As someone who shops online frequently, this tool has been a
                    game-changer. The recommendations are accurate and save me time
                    and money."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1" alt="Sara Malik" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Sara Malik</p>
                      <p className="text-sm text-gray-600">Online Shopper</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="w-full bg-pink-50 py-12 md:py-16" aria-label="Get Started Call to Action">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Ready to Discover Your Style?
              </h2>
              <p className="text-lg text-(--color-brown-light) mb-8 leading-relaxed">
                Start your personalized style journey today. It only takes a few minutes
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                <div className="p-6">
                  <Button
                    showArrow
                    fullWidth
                    variant="btn-primary"
                    className="py-6 px-9"
                    ariaLabel="Get started for free"
                    onClick={openAuthModal}
                  >
                    Get Started Free
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/AIchat")}
                  className="btn btn-outline btn-lg min-w-220px px-8 py-4 text-base font-semibold
                             border-[#7C736A] text-(--color-brown-light) 
                             hover:bg-[#7C736A] hover:text-white hover:border-[#7C736A]
                             transition-all duration-300 ease-in-out
                             focus:outline-none focus:ring-2 focus:ring-[#7C736A] focus:ring-offset-2"
                  aria-label="Chat with AI Stylist"
                >
                  Chat with AI Stylist
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Auth Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div 
            className="modal modal-open"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-box max-w-md p-0 overflow-hidden bg-white">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900">
                  Welcome to Personae
                </h3>
                <button
                  onClick={closeAuthModal}
                  className="btn btn-ghost btn-circle btn-sm"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Modal Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6 text-center">
                  Sign in to start your personalized style journey
                </p>
                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                </div>
                {/* Email Sign In Button */}
                <button
                  className="btn w-full py-3 mb-4 text-white font-medium
                             bg-[#7C736A] hover:bg-[#6B645D] border-none
                             transition-all duration-200"
                  onClick={() => {
                    window.location.href = "/auth";
                  }}
                >
                  Sign in with Email
                </button>
                {/* Terms and Privacy */}
                <p className="text-xs text-gray-500 text-center mt-6">
                  By continuing, you agree to our{" "}
                  <a href="/terms" className="text-[#7C736A] hover:underline">Terms</a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-(--color-brown-light) hover:underline">Privacy Policy</a>
                </p>
              </div>
            </div>
            {/* Backdrop Click to Close */}
            <div 
              className="modal-backdrop" 
              onClick={closeAuthModal}
              aria-hidden="true"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Discoverstyle;