import React, { useState } from 'react';
import { api } from '../api';
import { useCart } from '../context/CartContext';

const HERO_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAQF0P49s4DAQ1uicvQA29Hg4LhXJa33IGSFKSlfXrixkmSMITbTAyHG5O7Z71gEgW_1WeccgnanRQuWnS6lC3VyvvQjfOHdPTfW7lqNOsDkZAy2zRM2Xq3rAtq1wCrgjBVkO0gKgBwGMB14EOoHdZA6YQLyoTvjOgnVXKWN0tPXNjRGZCpgTrhbPe9uFUCgvg5eBdsP8m6DLQdSWq6EcJ7Af_uhbYDHRCPxWdG01_EPH5ThXJKHv63mtW_zIdx0w2Yh5EPq-fty8LL';

const NARRATIVE_IMG_1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDr3b_azAvy9FmlqqxQPn46wOa7pPJ8QspPKBewYwePM70xYkWRDJMlJNnOIM6aZ5ONronkO5mXKS4bazUOe2VVXQ9b3dklb2-QqpDw9Guvz43pld11gW_G8YDkC_1r6ezy_nHSKWPqG5vxi9B7cWtPn9gsG_4joGgfet_q6OHToRlX330DarEpOG2IclkGQqq1nYdIS8K3vh2LBl807A9bwJSFUiksJpDLJnaNJ8VerwfQ8zvsrMN0Bs5flwglZ8Sm-z3i5UjJIN9S';

const NARRATIVE_IMG_2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBW_2usHiGuN6Ld303DY5j_nX6b7iP2bDUq5Rlaq9-S_IuHwDbAm5M7B1H6EyRM5w06BpZEy0NbetVrDYNCvB5JD-haTZHz62eT425jgfVndYNylzfCBanwTU63ynGLjz_3inytc0rNtkA2Fy91JRAo7aoJ3XN6ofpXhAw91jE3CKZtauH0NyFfONwC7iajnneZJN9TjIbwdKtBJr8NBMGUGlzL1MK6H-3uHzmMh5g9om6fQyMYaV-w3-OgMUn-pN3pIFsINH2hqOtV';

const TEAM = [
  {
    name: 'Aisha Sharma',
    role: 'Founder & Head Roaster',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMI64RVbQyOPvxH_9TePUDRuRV2ZtftQug2X9_-xLy1BIZaqYDJ6LANX0CMqDCgT3zPJZ8adgbNb2iwIm-vW0BGAobDcf5aOOFfSCEAfwK9FZ0Q_y_fNe9sRrPsccDiZFjr6uVx25XSfoLO0HdjOWERKRN_6knWk_wZ9ojALFSQwDt1ePHnbjBvWnVJZigLsjeiOYD6hYKcCzZPfc-U7J6TBT6_5qESW4FUv-zEdMPEMlNICOVvTdb2w8G3jqAoaf_z8CPQI3MhUrC',
  },
  {
    name: 'Vikram Singh',
    role: 'Lead Barista',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZFb-Vg9y70a8eSeBRT0QtQZu7NXvaWYxTdy6cIIx0ohSxzR3oH4VmEP_VQJ1HATzyjQP0-CnzAV2-9oAd-nYVLgj5OfjBnGV_p-KELR2tqY3qTnx_eGVJszfOhJFoEJccWhe0PUelSCXlVp-Zq80xIqWRzGvxbDYydFhUaydD_pUFFZo5BAvuGvKbJVL_m8Shf6gZ5auh9F15glhlLmBCBt2HmmFGCWE5iodgQ0c32UA-jhii1wiYJZwqB1QnRG5iiTRlwBIbVF6I',
  },
  {
    name: 'Priya Patel',
    role: 'Operations Manager',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBisTkxbHqkYbAmPJZTh8brP1nnDS1gWJI_ukEc73QoW3gGiCSaWUmEiVCFFbcfHhkGINpeBh7A2jb0v2VcuZGIhNp3GgmYrtGNdeO6Xrs4xbtdBx3km0ZLEjdkSZQcY3OFDqPweB7yGWTCM-TrwP_PpuT3b-XNESu-QAT8jJeHXDqUx4ohuvMKde6S5Sp0_3HAuqjD1u5cvAulkB_qfJNhODuruwvD2sd_Y0E_kr8xZ3lycUdtWRfWqwXoY35MF3u46AE1aQHuTXUd',
  },
  {
    name: 'Rahul Verma',
    role: 'Pastry Chef',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn5Dtg1zSafi7rwfrA7F9RhumiBpZ6l1UwjcDPRjI2TgDQ3dspkmnW_VbfBSlv2XKNeL8hQdBbaN9_YFOQbHiUl8yJPmamO7uKGS7luQHO-YEO3eFk34pjl19lSmwVBQnSY2CRotTx-JRSE7FJ1m-GUMk0xVxHVK1XIy2bX---GSCI79Noy5NeI1Zwo6R7yrGNSYlH0PtOCtPYBHDNYpqge1JAx59fouCtklSdaH6g_4AtTL1-S33CveIAK_63ygzv69jrt5ftp2_B',
  },
];

export default function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useCart();

  const handleContact = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.sendContact({ name, email, message });
      showToast(res.message || 'Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      showToast(err.message || 'Could not send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <header className="relative w-full h-[520px] min-h-[380px] flex items-center justify-center bg-surface-container overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-multiply"
          style={{ backgroundImage: `url('${HERO_IMG}')` }}
        />
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-3xl">
          <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#6B1D1D] mb-md">
            Our Story
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Bringing small-batch specialty roasts and plant-based comfort to the heart of Patna.
            Sunlight Brew Coffee House is a sanctuary for connection.
          </p>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto py-xl px-margin-mobile md:px-margin-desktop space-y-xl md:space-y-[100px]">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Roasted With Morning Light
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Founded by locals who craved a space that merged high-end roasting craft with the
              warmth of a neighbor&apos;s living room, Sunlight Brew Coffee House was born. We
              roast in small batches and source our ingredients locally, supporting regional farmers
              while delivering an exceptional, entirely vegetarian menu.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every cup poured and every plate served is a testament to our commitment to ethical
              dining without compromising on flavor or luxury.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-sm md:gap-md h-[400px]">
            <img
              src={NARRATIVE_IMG_1}
              alt="Gourmet vegetarian avocado toast"
              className="w-full h-full object-cover rounded-lg ambient-shadow"
            />
            <img
              src={NARRATIVE_IMG_2}
              alt="Friends enjoying coffee at Sunlight Brew Coffee House"
              className="w-full h-full object-cover rounded-lg ambient-shadow mt-md"
            />
          </div>
        </section>

        <section className="bg-surface-container-low p-margin-mobile md:p-margin-desktop rounded-xl ambient-shadow">
          <div className="text-center max-w-2xl mx-auto mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">Our Values</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Committed to community, inclusivity, and sustainable roasting practices.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#6B1D1D] rounded-full flex items-center justify-center mb-md text-white">
                <span className="material-symbols-outlined text-[32px] icon-fill">eco</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                100% Vegetarian
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ethically sourced, purely plant-based culinary excellence that nourishes both body
                and soul.
              </p>
            </div>

            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#D4A574]/20 rounded-full flex items-center justify-center mb-md text-[#D4A574]">
                <span className="material-symbols-outlined text-[32px] icon-fill">diversity_3</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                Inclusive Space
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                A safe, welcoming environment for everyone in our community.
              </p>
              <span className="inline-flex items-center gap-1 bg-[#D4A574]/10 text-[#D4A574] px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px]">favorite</span> LGBTQ+
                Friendly
              </span>
            </div>

            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mb-md text-[#10B981]">
                <span className="material-symbols-outlined text-[32px] icon-fill">
                  volunteer_activism
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                Community Led
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                Empowering local voices and supporting regional growers.
              </p>
              <span className="inline-flex items-center gap-1 bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px]">star</span> Women-Owned
              </span>
            </div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-lg border-b border-surface-variant pb-sm">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Meet The Team</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                The faces behind your daily brew.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter">
            {TEAM.map((member) => (
              <div key={member.name} className="group">
                <div className="relative overflow-hidden rounded-xl mb-sm aspect-[3/4]">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface text-lg">
                  {member.name}
                </h4>
                <p className="font-body-md text-body-md text-[#6B1D1D]">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto bg-surface-container-lowest p-margin-mobile md:p-margin-desktop rounded-xl ambient-shadow">
          <div className="text-center mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">Get in Touch</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Have a question or want to collaborate? We&apos;d love to hear from you.
            </p>
          </div>
          <form onSubmit={handleContact} className="space-y-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-name">
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-email">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface"
                />
              </div>
            </div>
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-msg">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface resize-none"
              />
            </div>
            <div className="text-center pt-sm">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#6B1D1D] text-white font-label-md text-label-md px-xl py-sm rounded-full hover:bg-primary transition-colors duration-200 disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
