export default function CCode() {
  const sourceCode = `#include <stdio.h>

int main()
{
    /* SECTION 1: Character Array Index Lookup */

    char ch[] = {'R', 'M', 'D', 'S', 'E', 'A'};
    int pos[] = {2, 0, 4, 5, 1, 3};

    for(int i = 0; i < 6; i++)
    {
        printf("%c", ch[pos[i]]);
    }

    printf("\\n");


    /* SECTION 2: ASCII Math Shifting */

    printf("%c", 'H' + 1);
    printf("%c", 'P' - 2);
    printf("%c", 'Q' + 2);
    printf("%c", 'O' + 1);
    printf("%c", 'J' - 1);
    printf("%c", 'T' - 2);
    printf("%c", 'C' + 2);

    printf("\\n");


    /* SECTION 3: Decimal ASCII Equations
    -------------------------------------------------------------------------
       HINT FOR PARTICIPANTS:
       1. Take each decimal output number.
       2. Look up the decimal number from the archives to reveal the word!
       -------------------------------------------------------------------------*/

    int a1 = (30 * 2) + 6;
    int a2 = (40 * 2) + 5;
    int a3 = (20 * 4) + 4;

    printf("%d ", a1);
    printf("%d ", a2);
    printf("%d\\n", a3);


    /* SECTION 4: 9x9 Matrix Navigation */

    char grid[9][9] = {
        {'X','Q','Z','W','V','K','P','N','B'},
        {'H','M','F','L','O','Y','U','C','R'},
        {'J','W','D','A','E','G','T','S','O'},
        {'K','Z','P','I','V','B','M','X','Q'},
        {'R','F','N','C','G','L','H','Y','A'},
        {'U','T','O','J','W','S','E','D','K'},
        {'V','P','X','M','Q','Z','A','B','N'},
        {'L','H','Y','R','F','O','I','U','C'},
        {'E','S','T','K','J','W','D','G','T'}
    };

    printf("%c", grid[2][3]);
    printf("%c", grid[1][7]);
    printf("%c", grid[2][6]);
    printf("%c", grid[3][3]);
    printf("%c", grid[1][4]);
    printf("%c", grid[4][2]);
    printf("%c", grid[2][7]);

    printf("\\n");


    /* SECTION 5: Simulated Binary Math
      -------------------------------------------------------------------------
       HINT FOR PARTICIPANTS:
       1. Look at the output binary strings directly.
       2. Find each binary code from the archives to decode the word!
       ------------------------------------------------------------------------- */

    int b1 = (1000 * 1000) + (5*2);
    int b2 = (1010 * 1000) + (100*1) + 1;
    int b3 = (1001 * 1000) + (5-4);
    int b4 = (1001 * 1000) + (50*2);
    int b5 = (1000 * 1000) + (20 * 5);

    printf("%d ", b1);
    printf("%d ", b2);
    printf("%d ", b3);
    printf("%d ", b4);
    printf("%d\\n", b5);

    return 0;
}`;

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm tracking-[0.3em] text-blue-950">
          MEMORY FRAGMENT 04
        </p>

        <h1 className="mt-2 text-4xl font-bold text-blue-950">
          The Corrupted Terminal
        </h1>

        <p className="mt-4 max-w-3xl text-blue-950">
          A fragment of source code has been recovered from the
          archive. Five separate mechanisms hide five words.
          Decode them in order and reconstruct the final message.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-300 bg-slate-950 p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm font-bold text-green-400">
            ATHENA_TERMINAL
          </span>

          <span className="text-xs text-blue-950">
            C SOURCE RECOVERED
          </span>
        </div>

        <pre className="mt-6 max-h-[700px] overflow-auto whitespace-pre-wrap font-mono text-sm leading-7 text-green-400">
          {sourceCode}
        </pre>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border p-5">
          <h2 className="font-semibold">
            Section 1 — Array Lookup
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Use the values in <code>pos[]</code> to select
            characters from <code>ch[]</code>.
          </p>
        </div>

        <div className="rounded-2xl border p-5 ">
          <h2 className="font-semibold">
            Section 2 — ASCII Math
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Evaluate the character arithmetic and recover the
            shifted letters.
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <h2 className="font-semibold">
            Section 3 — Decimal ASCII
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Calculate the decimal values and use the supplied
            ASCII reference.
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <h2 className="font-semibold">
            Section 4 — Matrix Navigation
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Follow each <code>grid[row][column]</code> lookup.
          </p>
        </div>

        <div className="rounded-2xl border p-5 md:col-span-2">
          <h2 className="font-semibold">
            Section 5 — Binary-Style Output
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Calculate each output and use the binary column of
            your ASCII reference to decode the final word.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
        <h2 className="font-semibold text-blue-950">
          Final Extraction
        </h2>

        <p className="mt-2 text-blue-950">
          Combine the five decoded words in Section 1 through
          Section 5, in order.
        </p>
      </div>
    </section>
  );
}