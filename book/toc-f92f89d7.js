// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="title-page.html">The C++23 Programming Language</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="foreword.html">Foreword</a></span></li><li class="chapter-item expanded "><li class="part-title">Getting Started</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch01-00-getting-started.html"><strong aria-hidden="true">1.</strong> Getting Started</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch01-01-installation.html"><strong aria-hidden="true">1.1.</strong> Installation and Toolchains</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch01-02-hello-world.html"><strong aria-hidden="true">1.2.</strong> Hello, World!</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch01-03-xmake.html"><strong aria-hidden="true">1.3.</strong> Getting Comfortable with xmake</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch01-04-how-compilation-works.html"><strong aria-hidden="true">1.4.</strong> How C++ Compilation Works (with xmake)</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch02-00-guessing-game.html"><strong aria-hidden="true">2.</strong> Programming a Guessing Game</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch03-00-common-programming-concepts.html"><strong aria-hidden="true">3.</strong> Common Programming Concepts</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch03-01-variables-and-mutability.html"><strong aria-hidden="true">3.1.</strong> Variables, Constants, and constexpr</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch03-02-data-types.html"><strong aria-hidden="true">3.2.</strong> Data Types and C++23 Literals</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch03-03-functions.html"><strong aria-hidden="true">3.3.</strong> Functions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch03-04-control-flow.html"><strong aria-hidden="true">3.4.</strong> Control Flow and if consteval</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Ownership, Types, and Structure</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch04-00-understanding-ownership.html"><strong aria-hidden="true">4.</strong> Understanding Ownership, Lifetimes, and Value Semantics</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch04-01-raii-and-ownership.html"><strong aria-hidden="true">4.1.</strong> RAII and Resource Ownership</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch04-02-move-semantics.html"><strong aria-hidden="true">4.2.</strong> Move Semantics and Value Categories</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch04-03-references-and-views.html"><strong aria-hidden="true">4.3.</strong> References, std::span, and std::string_view</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch05-00-structs-and-classes.html"><strong aria-hidden="true">5.</strong> Using Structs and Classes to Structure Related Data</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch05-01-defining-structs.html"><strong aria-hidden="true">5.1.</strong> Defining Structs, Classes, and Rule of Zero</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch05-02-methods-and-deducing-this.html"><strong aria-hidden="true">5.2.</strong> Methods, const, and Deducing this</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch05-03-operators.html"><strong aria-hidden="true">5.3.</strong> Operators: Multidimensional [], &lt;=&gt;, and static ()</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch06-00-enums-and-sum-types.html"><strong aria-hidden="true">6.</strong> Enums, std::optional, and std::variant</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch06-01-enums.html"><strong aria-hidden="true">6.1.</strong> Scoped Enums and std::to_underlying</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch06-02-optional.html"><strong aria-hidden="true">6.2.</strong> std::optional and Monadic Operations</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch06-03-variant.html"><strong aria-hidden="true">6.3.</strong> std::variant and std::visit</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch07-00-modules-and-namespaces.html"><strong aria-hidden="true">7.</strong> Managing Growing Projects with Modules and Namespaces</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch07-01-namespaces.html"><strong aria-hidden="true">7.1.</strong> Namespaces and Header Hygiene</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch07-02-modules.html"><strong aria-hidden="true">7.2.</strong> C++20/23 Modules and import std;</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Standard Library and Error Handling</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch08-00-common-collections.html"><strong aria-hidden="true">8.</strong> Common Collections</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch08-01-vectors-and-strings.html"><strong aria-hidden="true">8.1.</strong> Vectors, Arrays, and Strings</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch08-02-maps-and-flat-containers.html"><strong aria-hidden="true">8.2.</strong> Maps, Sets, std::flat_map, and std::flat_set</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch08-03-mdspan.html"><strong aria-hidden="true">8.3.</strong> Multidimensional Views with std::mdspan</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch09-00-error-handling.html"><strong aria-hidden="true">9.</strong> Error Handling</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch09-01-expected.html"><strong aria-hidden="true">9.1.</strong> Recoverable Errors with std::expected</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch09-02-exceptions.html"><strong aria-hidden="true">9.2.</strong> Exceptions, noexcept, and Exception Safety</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch09-03-diagnostics.html"><strong aria-hidden="true">9.3.</strong> Diagnostics, std::unreachable, and std::stacktrace</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch10-00-generics-and-concepts.html"><strong aria-hidden="true">10.</strong> Generic Types, Concepts, and Templates</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch10-01-templates.html"><strong aria-hidden="true">10.1.</strong> Function and Class Templates</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch10-02-concepts.html"><strong aria-hidden="true">10.2.</strong> Concepts and requires Clauses</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch10-03-variadics.html"><strong aria-hidden="true">10.3.</strong> Variadic Templates and Fold Expressions</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch11-00-testing.html"><strong aria-hidden="true">11.</strong> Writing Automated Tests</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch11-01-writing-tests.html"><strong aria-hidden="true">11.1.</strong> Compile-Time Checks and Unit Tests</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch11-02-sanitizers.html"><strong aria-hidden="true">11.2.</strong> Sanitizers and Undefined Behavior Detection</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Putting It Together and Modern Abstractions</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch12-00-minigrep-project.html"><strong aria-hidden="true">12.</strong> An I/O Project: Building a Command-Line Program (minigrep)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch13-00-functional-features.html"><strong aria-hidden="true">13.</strong> Functional Features: Lambdas, Ranges, and Coroutines</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch13-01-lambdas.html"><strong aria-hidden="true">13.1.</strong> Lambdas and std::move_only_function</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch13-02-ranges.html"><strong aria-hidden="true">13.2.</strong> Ranges and C++23 Views</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch13-03-generators.html"><strong aria-hidden="true">13.3.</strong> Lazy Sequences with std::generator</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch14-00-compile-time.html"><strong aria-hidden="true">14.</strong> Compile-Time Programming</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch14-01-constexpr-consteval.html"><strong aria-hidden="true">14.1.</strong> constexpr and consteval in C++23</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch14-02-type-traits.html"><strong aria-hidden="true">14.2.</strong> Type Traits and Metaprogramming</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch15-00-smart-pointers.html"><strong aria-hidden="true">15.</strong> Smart Pointers and Resource Management</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch15-01-ownership-pointers.html"><strong aria-hidden="true">15.1.</strong> std::unique_ptr, std::shared_ptr, and std::weak_ptr</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch15-02-interop-and-lifetimes.html"><strong aria-hidden="true">15.2.</strong> C Interop Pointers and Explicit Lifetimes</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="dsa-00-overview.html"><strong aria-hidden="true">16.</strong> Simple Data Structures and Algorithms</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="dsa-01-linear-structures.html"><strong aria-hidden="true">16.1.</strong> Linear Structures: Stacks, Queues, and Linked Lists</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="dsa-02-searching-and-sorting.html"><strong aria-hidden="true">16.2.</strong> Searching and Sorting</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="dsa-03-trees-and-graphs.html"><strong aria-hidden="true">16.3.</strong> Trees, Hash Maps, and Simple Graph Traversal</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch16-00-concurrency.html"><strong aria-hidden="true">17.</strong> Fearless Concurrency</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch16-01-threads.html"><strong aria-hidden="true">17.1.</strong> std::jthread and Cooperative Cancellation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch16-02-synchronization.html"><strong aria-hidden="true">17.2.</strong> Mutexes, Atomics, Latches, and Semaphores</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="ch16-03-parallel-algorithms.html"><strong aria-hidden="true">17.3.</strong> Parallel Algorithms</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Design, I/O, and Systems C++</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch17-00-oop-and-polymorphism.html"><strong aria-hidden="true">18.</strong> Object-Oriented Programming and Value Polymorphism</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch18-00-formatting-and-io.html"><strong aria-hidden="true">19.</strong> Formatting, I/O, and Text Processing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch19-00-low-level-cpp23.html"><strong aria-hidden="true">20.</strong> Low-Level and Systems C++23</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ch20-00-final-project.html"><strong aria-hidden="true">21.</strong> Final Project: Building a Multithreaded Thread Pool</a></span></li><li class="chapter-item expanded "><li class="part-title">Appendices</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix-01-keywords.html"><strong aria-hidden="true">22.</strong> Appendix A: C++23 Keywords and Operators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix-02-cpp23-features.html"><strong aria-hidden="true">23.</strong> Appendix B: C++23 New Features Checklist</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix-03-headers.html"><strong aria-hidden="true">24.</strong> Appendix C: Standard Library Headers Map</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix-04-references.html"><strong aria-hidden="true">25.</strong> Appendix D: References and Further Reading</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix-05-reading-cppreference.html"><strong aria-hidden="true">26.</strong> Appendix E: How to Read cppreference</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

