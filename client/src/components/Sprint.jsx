import { motion } from "framer-motion";
const steps = ["Requirement","Planning","Design","Development","Testing","Deployment"];
export default function Roadmap() {  return (    <section className="bg-black text-white py-20 px-6">      <h2 className="text-4xl text-center mb-12">Sprint Roadmap</h2>
      <div className="relative max-w-6xl mx-auto">
        <motion.div          initial={{ width: 0 }}          whileInView={{ width: "100%" }}          transition={{ duration: 1 }}          className="absolute top-1/2 left-0 h-1 bg-blue-500"        />
        <div className="flex justify-between relative">          {steps.map((step, i) => (            <motion.div key={i}              initial={{ opacity: 0, y: 40 }}              whileInView={{ opacity: 1, y: 0 }}              transition={{ delay: i * 0.2 }}              className="text-center"            >              <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center">                {i+1}              </div>              <p className="mt-3">{step}</p>            </motion.div>
          ))}        </div>
      </div>    </section>  ); }