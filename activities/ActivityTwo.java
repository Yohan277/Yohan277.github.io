
import java.util.Scanner;

public class ThreeDim {
    public static void main(String[] args) {
        int total = 0;
        int threeDim1[][][] = {
            {{10,20},{30,40}},
            {{50,60},{70,80}}
        };

        Scanner sc = new Scanner(System.in);

        char ans;
        do {
            total = 0;

            System.out.println("Enter layer 0: ");

            for (int ctr1 = 0; ctr1 < threeDim1[0].length; ctr1++) {
                for (int ctr2 = 0; ctr2 < threeDim1[0][ctr1].length; ctr2++) {
                    threeDim1[0][ctr1][ctr2] = sc.nextInt();
                }
            }

            System.out.println("Enter layer 1: ");

            for (int ctr1 = 0; ctr1 < threeDim1[1].length; ctr1++) {
                for (int ctr2 = 0; ctr2 < threeDim1[1][ctr1].length; ctr2++) {
                    threeDim1[1][ctr1][ctr2] = sc.nextInt();
                }
            }

            for (int l = 0; l < threeDim1.length; l++) {
                System.out.println("Layers...." + l);

                for (int r = 0; r < threeDim1[l].length; r++) {
                    for (int c = 0; c < threeDim1[l][r].length; c++) {
                        System.out.println("threeDim1[" + l + "][" + r + "][" + c + "]: "
                                + threeDim1[l][r][c]);

                        total += threeDim1[l][r][c];
                    }
                }
            }

            System.out.println("Array has 8 numbers of elements.");
            System.out.println("Total is " + total);

            System.out.println("Do you want to try again Y/N: ");
            ans = sc.next().charAt(0);

        } while (ans == 'Y' || ans == 'y');

        sc.close();
    }
}
