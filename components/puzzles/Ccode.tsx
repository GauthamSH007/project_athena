export default function CCode() {
  const sourceCode = `#include <stdio.h>

    #include <stdio.h>
    int main()
{
    /* SECTION 1: Character Array Index Lookup */
    
    char ch[] = {'O', 'M', 'E', 'R', 'Y', 'M'};
    int pos[] = {1, 2, 5, 0, 3, 4};

    for(int i = 0; i < 6; i++)
    {
        printf("%c", ch[pos[i]]);
    }
    printf("\n");


    /* SECTION 2: ASCII Math Shifting */
    
    printf("%c", 'V' - 1);  
    printf("%c", 'M' + 1);  
    printf("%c", 'K' + 1);  
    printf("%c", 'P' - 1); 
    printf("%c", 'B' + 1);  
    printf("%c", 'L' - 1);  
    printf("%c", 'D' + 1);  
    printf("%c", 'E' - 1); 
    printf("\n");

    
    /* SECTION 3: Decimal ASCII Equations 
    HINT FOR PARTICIPANTS:
       1. Solve the arithmetic equations to get the decimal value for each character.
       2. Look up each decimal value in the Decimal column of your ASCII table. */

    int a1 = (10 * 6) + (12 / 2);         
    int a2 = (100 - 15) + 4;              
    int a3 = (90 - 15) + (20 / 4);        
    int a4 = (13 * 5);                    
    int a5 = (100 - 20) + 3;              
    int a6 = (7 * 12) - (2 / 2);          

    printf("%d ", a1);
    printf("%d ", a2);
    printf("%d ", a3);
    printf("%d ", a4);
    printf("%d ", a5);
    printf("%d\n", a6);

    
    /* SECTION 4: 9x9 Matrix Navigation */
    
    char grid[9][9] = {
        {'X', 'Q', 'Z', 'W', 'V', 'K', 'P', 'N', 'B'},
        {'H', 'M', 'F', 'L', 'O', 'Y', 'U', 'C', 'R'},
        {'J', 'W', 'D', 'A', 'E', 'G', 'T', 'S', 'O'},
        {'K', 'Z', 'P', 'I', 'V', 'B', 'M', 'X', 'Q'},
        {'R', 'F', 'N', 'C', 'G', 'L', 'H', 'Y', 'A'},
        {'U', 'T', 'O', 'J', 'W', 'S', 'E', 'D', 'K'},
        {'V', 'P', 'X', 'M', 'Q', 'Z', 'A', 'B', 'N'},
        {'L', 'H', 'Y', 'R', 'F', 'O', 'I', 'U', 'C'},
        {'E', 'S', 'T', 'K', 'J', 'W', 'D', 'G', 'T'}
    };

    printf("%c", grid[2][7]); 
    printf("%c", grid[2][4]); 
    printf("%c", grid[4][2]); 
    printf("%c", grid[2][6]); 
    printf("%c", grid[3][3]); 
    printf("%c", grid[4][2]); 
    printf("%c", grid[2][4]); 
    printf("%c", grid[1][3]); 
    printf("\n");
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
          <h2 className="font-semibold text-blue-950">
            Section 1 — Array Lookup
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Use the values in <code>pos[]</code> to select
            characters from <code>ch[]</code>.
          </p>
        </div>

        <div className="rounded-2xl border p-5 ">
          <h2 className="font-semibold text-blue-950">
            Section 2 — ASCII Math Shifting
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Evaluate the character arithmetic and recover the
            shifted letters. (e.g., 'H' + 1)
          </p>
        </div>

        <div className="rounded-2xl border p-5 ">
          <h2 className="font-semibold text-blue-950">
            Section 3 — Decimal Equations
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Solve the math equations to calculate the decimal values (e.g., 66).
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <h2 className="font-semibold text-blue-950">
            Section 4 — Matrix Navigation
          </h2>

          <p className="mt-2 text-sm text-blue-950">
            Follow each <code>grid[row][column]</code> lookup.
          </p>
        </div>

        <div className="rounded-2xl border p-5 md:col-span-2">
          <h2 className="font-semibold text-blue-950">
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