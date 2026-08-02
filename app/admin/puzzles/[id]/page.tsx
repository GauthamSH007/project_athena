import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/getCurrentAdmin";
import PuzzleEditor from "@/components/puzzleeditor";

type Props = {
    params: Promise<{
        id: string;
    }> | {
        id: string;
    };
};

export default async function EditPuzzle({ params }: Props) {
    const admin = await getCurrentAdmin();

    if (!admin) {
        redirect("/admin/login");
    }

    const resolvedParams = await params;

    const puzzle = await prisma.puzzle.findUnique({
        where: {
            id: Number(resolvedParams.id),
        },
    });

    if (!puzzle) {

        return <h1>Puzzle not found</h1>;

    }

    return (

        <main
            style={{
                maxWidth: "700px",
                margin: "40px auto",
            }}
        >

            <h1>Edit Puzzle {puzzle.id}</h1>
            <PuzzleEditor
                id={puzzle.id}
                title={puzzle.title}
                description={puzzle.description}
                answer={puzzle.answer}
            />

        </main>

    );

}
