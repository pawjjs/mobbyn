<template>
    <div class="flex flex-col lg:flex-row w-full min-h-screen">
        <section class="flex flex-col justify-between flex-1 min-h-85 p-10">
            <RouterLink to="/" class="self-start font-moj text-4xl">DUREŃ</RouterLink>

            <div  class="relative flex items-center justify-center h-72">
                <div class="absolute flex flex-col justify-between w-36 h-52 p-3 rounded-xl text-3xl font-bold text-orange-300 bg-stone-900 border-2 border-orange-500 shadow-[0_0_18px_6px_rgba(255,106,26,.55)] -translate-x-28 -rotate-12">
                    A<span class="self-center text-7xl">♦</span><span class="self-end rotate-180">A</span>
                </div>
                <div class="absolute flex flex-col justify-between w-36 h-52 p-3 rounded-xl text-3xl font-bold text-stone-900 bg-amber-200 border-4 border-double border-amber-900 translate-x-28 rotate-12">
                    K<span class="self-center text-7xl">♣</span><span class="self-end rotate-180">K</span>
                </div>
                <div class="absolute flex flex-col justify-between w-40 h-56 p-3 rounded-xl text-3xl font-bold text-black bg-stone-100 ring-4 ring-sky-300 shadow-xl -translate-y-3">
                    A<span class="self-center text-8xl">♠</span><span class="self-end rotate-180">A</span>
                </div>
            </div>

            <div class="max-w-md space-y-3">
                <h2 class="text-4xl font-bold">Nie zostań durniem.</h2>
                <i>Pierwsze zapiski o grze Dureń były z 1790 roku.</i>
            </div>
        </section>

        <main class="flex items-center justify-center flex-1 p-10 bg-[#111A17] text-[15px] text-[#EDEAE2]">
            <slot />
        </main>
    </div>
</template>
